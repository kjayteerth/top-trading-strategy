from dataclasses import dataclass, field
from typing import Optional
import pandas as pd

from .config import StrategyConfig, QtyType, CommissionType, Direction
from .strategy_base import OrderRequest, OrderDirection


@dataclass
class Position:
    entry_id: str
    direction: OrderDirection
    qty: float
    entry_price: float
    entry_bar: int
    entry_time: pd.Timestamp
    commission_paid: float = 0.0


@dataclass
class Trade:
    """A completed round-trip trade."""
    entry_id: str
    direction: OrderDirection
    qty: float
    entry_price: float
    entry_bar: int
    entry_time: pd.Timestamp
    exit_price: float
    exit_bar: int
    exit_time: pd.Timestamp
    pnl: float
    pnl_percent: float
    commission_total: float
    bars_held: int
    exit_reason: str = ""


@dataclass
class PendingExit:
    exit_id: str
    from_entry: str
    stop: Optional[float] = None
    limit: Optional[float] = None
    profit: Optional[float] = None
    loss: Optional[float] = None
    trail_points: Optional[float] = None
    trail_offset: Optional[float] = None
    trail_price: Optional[float] = None
    qty: Optional[float] = None


class Portfolio:
    """
    Manages positions, order execution, trade tracking, and equity.

    Order execution model (matching TradingView):
    - Market orders from bar N execute at bar N+1 open.
    - Stop/limit exit orders check against bar high/low/open.
    - Reversals: entry in opposite direction closes current position first.
    """

    def __init__(self, config: StrategyConfig):
        self.config = config
        self.initial_capital = config.initial_capital
        self.cash = config.initial_capital
        self.positions: list[Position] = []
        self.pending_exits: list[PendingExit] = []
        self.closed_trades: list[Trade] = []
        self.equity_curve: list[float] = []
        self._entry_count: dict[str, int] = {}

    def process_orders(self, orders: list[OrderRequest], bar_data: dict,
                       bar_index: int, bar_time: pd.Timestamp,
                       fill_price_key: str = "open") -> None:
        for order in orders:
            if order.action == "entry":
                self._handle_entry(order, bar_data, bar_index, bar_time, fill_price_key)
            elif order.action == "close":
                self._handle_close(order, bar_data[fill_price_key], bar_index, bar_time)
            elif order.action == "exit":
                self._handle_exit_order(order)

    def _handle_entry(self, order: OrderRequest, bar_data: dict,
                      bar_index: int, bar_time: pd.Timestamp,
                      fill_price_key: str = "open") -> None:
        direction = order.direction
        if direction is None:
            return

        # Check direction allowed
        if self.config.direction == Direction.LONG and direction == OrderDirection.SHORT:
            return
        if self.config.direction == Direction.SHORT and direction == OrderDirection.LONG:
            return

        fill_price = bar_data[fill_price_key]

        # Handle limit/stop orders for entry (with gap-open logic)
        if order.limit is not None or order.stop is not None:
            if not self._check_entry_trigger(order, bar_data):
                return
            bar_open = bar_data["open"]
            if order.limit is not None:
                if direction == OrderDirection.LONG:
                    fill_price = min(bar_open, order.limit)
                else:
                    fill_price = max(bar_open, order.limit)
            elif order.stop is not None:
                if direction == OrderDirection.LONG:
                    fill_price = max(bar_open, order.stop)
                else:
                    fill_price = min(bar_open, order.stop)

        # Reversal: close opposite positions first
        opposite_positions = [
            p for p in self.positions
            if p.direction != direction
        ]
        if opposite_positions:
            for pos in opposite_positions:
                self._close_position(pos, fill_price, bar_index, bar_time, "reversal")
            # Clear pending exits for reversed positions
            reversed_ids = {p.entry_id for p in opposite_positions}
            self.pending_exits = [
                pe for pe in self.pending_exits
                if pe.from_entry not in reversed_ids
            ]

        # Check pyramiding limit
        same_dir_count = sum(
            1 for p in self.positions if p.direction == direction
        )
        if same_dir_count >= self.config.pyramiding:
            return

        # Calculate quantity
        qty = order.qty if order.qty is not None else self._calculate_qty(fill_price)
        if qty <= 0:
            return

        # Apply slippage
        fill_price = self._apply_slippage(fill_price, direction, is_entry=True)

        # Calculate commission
        commission = self._calculate_commission(qty, fill_price)

        # Execute entry
        self.positions.append(Position(
            entry_id=order.id,
            direction=direction,
            qty=qty,
            entry_price=fill_price,
            entry_bar=bar_index,
            entry_time=bar_time,
            commission_paid=commission,
        ))
        self.cash -= commission
        self._entry_count[order.id] = self._entry_count.get(order.id, 0) + 1

    def _handle_close(self, order: OrderRequest, fill_price: float,
                      bar_index: int, bar_time: pd.Timestamp) -> None:
        if order.id == "__all__":
            for pos in list(self.positions):
                price = self._apply_slippage(fill_price, pos.direction, is_entry=False)
                self._close_position(pos, price, bar_index, bar_time, "close_all")
            self.pending_exits.clear()
        else:
            matching = [p for p in self.positions if p.entry_id == order.id]
            for pos in matching:
                price = self._apply_slippage(fill_price, pos.direction, is_entry=False)
                if order.qty_percent is not None and order.qty_percent < 100:
                    import math as _math
                    close_qty = _math.floor(pos.qty * order.qty_percent / 100.0)
                    if 0 < close_qty < pos.qty:
                        self._partial_close_position(
                            pos, close_qty, price, bar_index, bar_time,
                            order.comment or "partial_close"
                        )
                    elif close_qty >= pos.qty:
                        self._close_position(pos, price, bar_index, bar_time, "close")
                else:
                    self._close_position(pos, price, bar_index, bar_time, "close")
            # Remove related pending exits only on full close
            if order.qty_percent is None or order.qty_percent >= 100:
                self.pending_exits = [
                    pe for pe in self.pending_exits if pe.from_entry != order.id
                ]

    def _handle_exit_order(self, order: OrderRequest) -> None:
        """Register a pending exit (stop-loss, take-profit, trailing stop)."""
        # Resolve profit/loss to absolute price levels
        matching = [p for p in self.positions if p.entry_id == order.from_entry]
        if not matching:
            return

        pos = matching[0]
        stop_price = order.stop
        limit_price = order.limit

        if order.loss is not None and stop_price is None:
            if pos.direction == OrderDirection.LONG:
                stop_price = pos.entry_price - order.loss
            else:
                stop_price = pos.entry_price + order.loss

        if order.profit is not None and limit_price is None:
            if pos.direction == OrderDirection.LONG:
                limit_price = pos.entry_price + order.profit
            else:
                limit_price = pos.entry_price - order.profit

        # Remove existing pending exit for same from_entry
        self.pending_exits = [
            pe for pe in self.pending_exits if pe.from_entry != order.from_entry
        ]

        trail_price = None
        if order.trail_points is not None:
            if pos.direction == OrderDirection.LONG:
                trail_price = pos.entry_price
            else:
                trail_price = pos.entry_price

        # Round stop/limit to tick size using TradingView's conservative rounding:
        # Stops/limits are rounded to make them HARDER to trigger (further from price).
        # LONG stop (below): floor. SHORT stop (above): ceil.
        # LONG limit (above): ceil. SHORT limit (below): floor.
        if stop_price is not None:
            if pos.direction == OrderDirection.LONG:
                stop_price = self._floor_to_tick(stop_price)
            else:
                stop_price = self._ceil_to_tick(stop_price)
        if limit_price is not None:
            if pos.direction == OrderDirection.LONG:
                limit_price = self._ceil_to_tick(limit_price)
            else:
                limit_price = self._floor_to_tick(limit_price)

        self.pending_exits.append(PendingExit(
            exit_id=order.id,
            from_entry=order.from_entry,
            stop=stop_price,
            limit=limit_price,
            trail_points=order.trail_points,
            trail_offset=order.trail_offset,
            trail_price=trail_price,
            qty=order.qty,
        ))

    def check_pending_exits(self, bar_data: dict,
                            bar_index: int, bar_time: pd.Timestamp,
                            fill_at_close: bool = False,
                            same_bar_exit: bool = False,
                            only_entries: set = None) -> None:
        """Check if pending stop/limit/trailing orders trigger on this bar.

        IMPORTANT: In TradingView, strategy.exit() covers ALL fills (positions)
        for a given entry ID. When a stop/limit triggers, ALL positions with
        that entry_id are closed simultaneously, not just the first one.

        Fill price logic:
        - Old pending exits (same_bar_exit=False): fill at stop/limit price,
          or at bar open if price gaps through (gap-open logic).
        - Same-bar exits (same_bar_exit=True): fill at stop/limit price if
          triggered during the bar. If bar opens past the stop/limit (gap
          through), fill at bar close (the order was just placed so can't
          fill at the already-passed open).
        """
        triggered = []

        for pe in self.pending_exits:
            if only_entries is not None and pe.from_entry not in only_entries:
                continue
            matching = [p for p in self.positions if p.entry_id == pe.from_entry]
            if not matching:
                triggered.append(pe)
                continue

            # Use first position for direction reference
            pos = matching[0]
            bar_high = bar_data["high"]
            bar_low = bar_data["low"]
            bar_open = bar_data["open"]
            bar_close = bar_data["close"]

            # Update trailing stop
            if pe.trail_points is not None and pe.trail_price is not None:
                offset = pe.trail_offset if pe.trail_offset else pe.trail_points
                if pos.direction == OrderDirection.LONG:
                    pe.trail_price = max(pe.trail_price, bar_high)
                    pe.stop = pe.trail_price - offset
                else:
                    pe.trail_price = min(pe.trail_price, bar_low)
                    pe.stop = pe.trail_price + offset

            # Determine which exit triggers
            stop_triggered = False
            limit_triggered = False

            if same_bar_exit:
                # Same-bar exits: evaluate using CLOSE price only.
                # The order was just placed by the script on this bar.
                # With process_orders_on_close, it's evaluated at close.
                if pe.stop is not None:
                    if pos.direction == OrderDirection.LONG:
                        stop_triggered = bar_close <= pe.stop
                    else:
                        stop_triggered = bar_close >= pe.stop
                if pe.limit is not None:
                    if pos.direction == OrderDirection.LONG:
                        limit_triggered = bar_close >= pe.limit
                    else:
                        limit_triggered = bar_close <= pe.limit
            else:
                # Old pending exits: evaluate using HIGH/LOW (intrabar).
                if pe.stop is not None:
                    if pos.direction == OrderDirection.LONG:
                        stop_triggered = bar_low <= pe.stop
                    else:
                        stop_triggered = bar_high >= pe.stop
                if pe.limit is not None:
                    if pos.direction == OrderDirection.LONG:
                        limit_triggered = bar_high >= pe.limit
                    else:
                        limit_triggered = bar_low <= pe.limit

            # Intrabar assumption: when both trigger, use bar direction
            # (only relevant for old pending exits using high/low)
            if stop_triggered and limit_triggered and not same_bar_exit:
                is_bull = bar_close > bar_open
                if pos.direction == OrderDirection.LONG:
                    execute_stop = is_bull
                else:
                    execute_stop = not is_bull
                if execute_stop:
                    limit_triggered = False
                else:
                    stop_triggered = False

            if stop_triggered:
                if fill_at_close or same_bar_exit:
                    # Same-bar exits always fill at close
                    fill = bar_close
                else:
                    # Old pending exits: fill at stop price with gap-open logic
                    if pos.direction == OrderDirection.LONG:
                        fill = min(bar_open, pe.stop)
                    else:
                        fill = max(bar_open, pe.stop)
                fill = self._apply_slippage(fill, pos.direction, is_entry=False)
                for p in matching:
                    self._close_position(p, fill, bar_index, bar_time, f"exit_stop:{pe.exit_id}")
                triggered.append(pe)
                continue

            if limit_triggered:
                if fill_at_close or same_bar_exit:
                    fill = bar_close
                else:
                    # Old pending exits: fill at limit price with gap-open logic
                    if pos.direction == OrderDirection.LONG:
                        fill = max(bar_open, pe.limit)
                    else:
                        fill = min(bar_open, pe.limit)
                fill = self._apply_slippage(fill, pos.direction, is_entry=False)
                for p in matching:
                    self._close_position(p, fill, bar_index, bar_time, f"exit_limit:{pe.exit_id}")
                triggered.append(pe)
                continue

        # Remove triggered exits
        for pe in triggered:
            if pe in self.pending_exits:
                self.pending_exits.remove(pe)

    def _close_position(self, pos: Position, exit_price: float,
                        bar_index: int, bar_time: pd.Timestamp,
                        reason: str) -> None:
        if pos not in self.positions:
            return

        exit_commission = self._calculate_commission(pos.qty, exit_price)

        if pos.direction == OrderDirection.LONG:
            pnl = (exit_price - pos.entry_price) * pos.qty
        else:
            pnl = (pos.entry_price - exit_price) * pos.qty

        total_commission = pos.commission_paid + exit_commission
        net_pnl = pnl - total_commission
        entry_value = pos.entry_price * pos.qty
        pnl_pct = (net_pnl / entry_value * 100.0) if entry_value > 0 else 0.0

        self.closed_trades.append(Trade(
            entry_id=pos.entry_id,
            direction=pos.direction,
            qty=pos.qty,
            entry_price=pos.entry_price,
            entry_bar=pos.entry_bar,
            entry_time=pos.entry_time,
            exit_price=exit_price,
            exit_bar=bar_index,
            exit_time=bar_time,
            pnl=net_pnl,
            pnl_percent=pnl_pct,
            commission_total=total_commission,
            bars_held=bar_index - pos.entry_bar,
            exit_reason=reason,
        ))

        # Update cash: return entry capital + pnl - exit commission
        self.cash += pnl - exit_commission
        self.positions.remove(pos)
        self._entry_count[pos.entry_id] = max(0, self._entry_count.get(pos.entry_id, 1) - 1)

    def _partial_close_position(self, pos: Position, close_qty: float,
                                exit_price: float, bar_index: int,
                                bar_time: pd.Timestamp, reason: str) -> None:
        """Close a portion of a position, keeping the rest open."""
        exit_commission = self._calculate_commission(close_qty, exit_price)

        if pos.direction == OrderDirection.LONG:
            pnl = (exit_price - pos.entry_price) * close_qty
        else:
            pnl = (pos.entry_price - exit_price) * close_qty

        # Proportional entry commission for the closed portion
        entry_comm_portion = pos.commission_paid * (close_qty / pos.qty)
        total_commission = entry_comm_portion + exit_commission
        net_pnl = pnl - total_commission
        entry_value = pos.entry_price * close_qty
        pnl_pct = (net_pnl / entry_value * 100.0) if entry_value > 0 else 0.0

        # Record trade for closed portion
        self.closed_trades.append(Trade(
            entry_id=pos.entry_id,
            direction=pos.direction,
            qty=close_qty,
            entry_price=pos.entry_price,
            entry_bar=pos.entry_bar,
            entry_time=pos.entry_time,
            exit_price=exit_price,
            exit_bar=bar_index,
            exit_time=bar_time,
            pnl=net_pnl,
            pnl_percent=pnl_pct,
            commission_total=total_commission,
            bars_held=bar_index - pos.entry_bar,
            exit_reason=reason,
        ))

        # Update position: reduce qty, adjust commission
        pos.qty -= close_qty
        pos.commission_paid -= entry_comm_portion

        # Update cash
        self.cash += pnl - exit_commission

    def _check_entry_trigger(self, order: OrderRequest, bar_data: dict) -> bool:
        if order.limit is not None:
            if order.direction == OrderDirection.LONG:
                return bar_data["low"] <= order.limit
            else:
                return bar_data["high"] >= order.limit
        if order.stop is not None:
            if order.direction == OrderDirection.LONG:
                return bar_data["high"] >= order.stop
            else:
                return bar_data["low"] <= order.stop
        return True

    def _calculate_commission(self, qty: float, price: float) -> float:
        if self.config.commission_type == CommissionType.PERCENT:
            return qty * price * (self.config.commission_value / 100.0)
        else:
            return self.config.commission_value * qty

    def _round_to_tick(self, price: float) -> float:
        """Round price to nearest tick size."""
        if self.config.tick_size <= 0:
            return price
        return round(price / self.config.tick_size) * self.config.tick_size

    def _floor_to_tick(self, price: float) -> float:
        """Floor price to tick size (round down)."""
        if self.config.tick_size <= 0:
            return price
        import math
        return math.floor(price / self.config.tick_size) * self.config.tick_size

    def _ceil_to_tick(self, price: float) -> float:
        """Ceil price to tick size (round up)."""
        if self.config.tick_size <= 0:
            return price
        import math
        return math.ceil(price / self.config.tick_size) * self.config.tick_size

    def _apply_slippage(self, price: float, direction: OrderDirection,
                        is_entry: bool) -> float:
        if self.config.slippage == 0:
            return price
        tick = self.config.tick_size if self.config.tick_size > 0 else 0.01
        slip = self.config.slippage * tick
        if (direction == OrderDirection.LONG and is_entry) or \
           (direction == OrderDirection.SHORT and not is_entry):
            return price + slip
        else:
            return price - slip

    def _calculate_qty(self, price: float) -> float:
        import math as _math
        if self.config.default_qty_type == QtyType.FIXED:
            return self.config.default_qty_value
        elif self.config.default_qty_type == QtyType.CASH:
            raw = self.config.default_qty_value / price if price > 0 else 0
            return _math.floor(raw) if raw >= 1 else raw
        elif self.config.default_qty_type == QtyType.PERCENT_OF_EQUITY:
            equity = self.get_equity(price)
            cash_amount = equity * self.config.default_qty_value / 100.0
            raw = cash_amount / price if price > 0 else 0
            # TradingView truncates qty to integer for stocks/indices
            return _math.floor(raw)
        return self.config.default_qty_value

    def get_equity(self, current_price: float) -> float:
        unrealized = 0.0
        for pos in self.positions:
            if pos.direction == OrderDirection.LONG:
                unrealized += (current_price - pos.entry_price) * pos.qty
            else:
                unrealized += (pos.entry_price - current_price) * pos.qty
        return self.cash + unrealized

    def update_equity_curve(self, close_price: float) -> None:
        self.equity_curve.append(self.get_equity(close_price))

    @property
    def is_long(self) -> bool:
        return any(p.direction == OrderDirection.LONG for p in self.positions)

    @property
    def is_short(self) -> bool:
        return any(p.direction == OrderDirection.SHORT for p in self.positions)

    @property
    def position_size(self) -> float:
        return sum(
            p.qty if p.direction == OrderDirection.LONG else -p.qty
            for p in self.positions
        )
