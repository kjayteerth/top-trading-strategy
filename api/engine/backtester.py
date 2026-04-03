import sys
import time

import pandas as pd
from typing import Optional

from .config import StrategyConfig
from .data_loader import DataLoader
from .strategy_base import Strategy, OrderDirection
from .portfolio import Portfolio
from .reporter import Reporter, BacktestResult
# License check not used in demo API


class Backtester:
    """
    Bar-by-bar strategy tester.

    Two execution modes (matching TradingView):

    process_orders_on_close=False (default):
        1. Check pending exit orders against current bar high/low
        2. Execute market orders from previous bar at current bar open
        3. Run strategy.next() (generates orders for next bar)
        4. Update equity curve

    process_orders_on_close=True:
        1. Check pending exit orders against current bar high/low
        2. Run strategy.next() (generates orders)
        3. Execute orders immediately at current bar close
        4. Update equity curve
    """

    def __init__(self, strategy: Strategy, data_path: str,
                 config_override: Optional[StrategyConfig] = None,
                 preloaded_data: Optional[pd.DataFrame] = None,
                 silent: bool = False):
        self.strategy = strategy
        self.data_path = data_path
        self.config = config_override or strategy.config()
        self.portfolio = Portfolio(self.config)
        self.data: Optional[pd.DataFrame] = None
        self._preloaded_data = preloaded_data
        self._silent = silent

    def run(self) -> BacktestResult:
        # 0. Verify license
        # require_license()  # Disabled for demo

        # 1. Load data (or use pre-loaded)
        if self._preloaded_data is not None:
            self.data = self._preloaded_data
        else:
            self.data = DataLoader.load(
                self.data_path,
                start_date=self.config.start_date,
                end_date=self.config.end_date,
            )

        print(f"Loaded {len(self.data)} bars from {self.data.index[0]} to {self.data.index[-1]}")

        # 2. Initialize strategy
        self.strategy._set_data(self.data)
        self.strategy._portfolio = self.portfolio
        self.strategy.init(self.data)

        # 3. Bar-by-bar simulation
        if self.config.process_orders_on_close:
            self._run_on_close()
        else:
            self._run_on_open()

        # 4. Force-close remaining positions
        self._close_remaining_positions()

        # 5. Build result
        return Reporter.generate(
            config=self.config,
            trades=self.portfolio.closed_trades,
            equity_curve=self.portfolio.equity_curve,
            data=self.data,
        )

    def _run_on_open(self) -> None:
        """Standard mode: orders from bar N fill at bar N+1 open.

        TradingView execution order with process_orders_on_close=false:
        1. Market orders from bar N-1 fill at bar N open (entries/closes)
        2. Pending exit orders checked against bar N OHLC
        3. Strategy script runs (generates orders for bar N+1)
        4. Exit orders from script are registered immediately (available
           for next bar's step 2, giving correct 1-bar delay)

        Key: In TV, strategy.entry() (reversal) takes priority over
        strategy.exit() (stop) when both trigger on the same bar.
        Market orders (entries/closes) execute first, then pending exits
        are checked only for positions that still exist.
        """
        pending_market_orders = []
        _total = len(self.data)
        _t0 = time.time()

        for bar_idx in range(_total):
            self._print_progress(bar_idx, _total, _t0)
            bar_data = self._bar_data(bar_idx)
            bar_time = self.data.index[bar_idx]

            # Track positions before any execution
            positions_before = {p.entry_id for p in self.portfolio.positions}

            # Step A: Execute market orders from previous bar at open.
            # This runs BEFORE pending exit checks, matching TV's behavior
            # where entry/reversal takes priority over stop-loss.
            if pending_market_orders:
                self.portfolio.process_orders(
                    pending_market_orders, bar_data, bar_idx, bar_time,
                    fill_price_key="open"
                )

            # Step B: Check pending exit orders against bar OHLC.
            # Only check exits for positions that weren't just reversed/closed
            # by the market orders in Step A. This prevents the stop from
            # firing on positions that were already closed by a reversal.
            positions_after_entries = {p.entry_id for p in self.portfolio.positions}
            # Clean up pending exits for positions that no longer exist
            # (closed by reversal in Step A)
            reversed_entries = positions_before - positions_after_entries
            if reversed_entries:
                self.portfolio.pending_exits = [
                    pe for pe in self.portfolio.pending_exits
                    if pe.from_entry not in reversed_entries
                ]
            self.portfolio.check_pending_exits(bar_data, bar_idx, bar_time)

            # Step C: Run strategy logic
            self.strategy._set_bar_index(bar_idx)
            self.strategy.next()
            all_orders = self.strategy._get_pending_orders()

            # Step D: Separate exit orders from market orders.
            # Exit orders are registered immediately so they're available
            # for Step B of the NEXT bar (1-bar delay, matching TV).
            # Market orders wait until Step A of the next bar.
            pending_market_orders = []
            for order in all_orders:
                if order.action == "exit":
                    self.portfolio._handle_exit_order(order)
                else:
                    pending_market_orders.append(order)

            # Step E: Update equity curve
            self.portfolio.update_equity_curve(bar_data["close"])

    def _run_on_close(self) -> None:
        """process_orders_on_close mode: orders fill at current bar close.

        TradingView execution model with process_orders_on_close=true:
        1. Script runs FIRST — sees positions from end of previous bar.
        2. Previously pending exits (from earlier bars) checked against bar
           OHLC. If triggered, fill at stop/limit price.
        3. Exit orders from script: registered and evaluated for positions
           that EXISTED when the script ran (not new entries). If triggered,
           fill at bar CLOSE (same-bar exit evaluation).
        4. Market orders (entries/closes) fill at bar close.
        5. Exit orders for just-entered positions: registered as pending
           for next bar (not evaluated against current bar).
        """
        _total = len(self.data)
        _t0 = time.time()

        for bar_idx in range(_total):
            self._print_progress(bar_idx, _total, _t0)
            bar_data = self._bar_data(bar_idx)
            bar_time = self.data.index[bar_idx]

            # Step 1: Run strategy logic FIRST (sees state before exits).
            self.strategy._set_bar_index(bar_idx)
            self.strategy.next()
            orders = self.strategy._get_pending_orders()

            # Track positions the script saw (before any exits/entries).
            script_saw_entries = {p.entry_id for p in self.portfolio.positions}

            # Step 2: Check OLD pending exits (from previous bars).
            # Old pending exits fill at stop/limit price (not bar close).
            # Only same-bar exits (Step 3) fill at bar close.
            self.portfolio.check_pending_exits(
                bar_data, bar_idx, bar_time, fill_at_close=False
            )

            # Positions that survived old exit checks.
            surviving_entries = {p.entry_id for p in self.portfolio.positions}

            # Separate exit orders from market orders.
            exit_orders = []
            market_orders = []
            for o in orders:
                if o.action == "exit":
                    exit_orders.append(o)
                else:
                    market_orders.append(o)

            # Step 3: Exit orders for positions that SURVIVED old exits.
            # Register updated stops, evaluate against current bar.
            # Same-bar exits fill at the stop/limit price (not bar close).
            exit_for_surviving = [eo for eo in exit_orders
                                  if eo.from_entry in surviving_entries]

            if exit_for_surviving:
                surv_entries = set()
                for eo in exit_for_surviving:
                    self.portfolio._handle_exit_order(eo)
                    surv_entries.add(eo.from_entry)
                self.portfolio.check_pending_exits(
                    bar_data, bar_idx, bar_time,
                    same_bar_exit=True, only_entries=surv_entries
                )

            # Track which entries were fully closed by Steps 2-3.
            entries_after_exits = {p.entry_id for p in self.portfolio.positions}
            fully_closed_entries = script_saw_entries - entries_after_exits

            # Step 4: Execute market orders (entries/closes) at close.
            if market_orders:
                self.portfolio.process_orders(
                    market_orders, bar_data, bar_idx, bar_time,
                    fill_price_key="close"
                )

            # Step 5: Zombie same-bar exit evaluation (LONG only).
            # In TradingView, exits are processed BEFORE entries. When a
            # trailing stop triggers and closes a LONG cluster, the pyramid
            # entry fills afterward. If the stop is above the close, the
            # zombie immediately exits at close (pnl≈0). For SHORT zombies,
            # the exit rule doesn't catch the new position.
            if exit_orders and fully_closed_entries:
                current_entries = {p.entry_id for p in self.portfolio.positions}
                zombie_entries = fully_closed_entries & current_entries
                if zombie_entries:
                    zombie_exit_entries = set()
                    for eo in exit_orders:
                        if eo.from_entry in zombie_entries:
                            # Only evaluate for LONG zombies where stop > close
                            matching = [p for p in self.portfolio.positions
                                       if p.entry_id == eo.from_entry]
                            if matching and matching[0].direction == OrderDirection.LONG:
                                self.portfolio._handle_exit_order(eo)
                                zombie_exit_entries.add(eo.from_entry)
                    if zombie_exit_entries:
                        self.portfolio.check_pending_exits(
                            bar_data, bar_idx, bar_time,
                            same_bar_exit=True,
                            only_entries=zombie_exit_entries
                        )

            # Step 5b: Register and evaluate exit orders for just-entered positions.
            # When entry() and exit() are placed on the same bar (e.g.,
            # Barometer's Chandelier stop placed at entry time), the exit
            # is registered and evaluated as a same-bar exit (against close).
            # If the stop triggers immediately (e.g., Chandelier stop >= close
            # for a LONG), TV exits at close with pnl≈0.
            if exit_orders:
                pending_from = {pe.from_entry for pe in self.portfolio.pending_exits}
                new_exit_entries = set()
                for eo in exit_orders:
                    if eo.from_entry not in pending_from:
                        self.portfolio._handle_exit_order(eo)
                        new_exit_entries.add(eo.from_entry)
                # Evaluate same-bar: if stop triggers on entry bar, fill at close
                if new_exit_entries:
                    self.portfolio.check_pending_exits(
                        bar_data, bar_idx, bar_time,
                        same_bar_exit=True, only_entries=new_exit_entries
                    )

            # Step 6: Update equity curve.
            self.portfolio.update_equity_curve(bar_data["close"])

    def _print_progress(self, bar_idx: int, total: int, start_time: float) -> None:
        """Print a progress bar every ~2% of bars."""
        if self._silent:
            return
        step = max(1, total // 50)
        if bar_idx % step != 0 and bar_idx != total - 1:
            return
        elapsed = time.time() - start_time
        pct = (bar_idx + 1) / total
        bar_len = 25
        filled = int(bar_len * pct)
        bar = "█" * filled + "░" * (bar_len - filled)
        bars_sec = int((bar_idx + 1) / elapsed) if elapsed > 0 else 0
        if elapsed > 0 and pct > 0:
            eta = elapsed / pct * (1 - pct)
            eta_str = f"{eta:.0f}s" if eta < 60 else f"{int(eta//60)}m{int(eta%60):02d}s"
        else:
            eta_str = "..."
        end = "\n" if bar_idx == total - 1 else ""
        print(f"\r  {bar} {pct:>6.1%}  |  {bar_idx+1}/{total} bars  |  "
              f"{bars_sec} bars/s  |  ETA: {eta_str}   ",
              end=end, flush=True, file=sys.stderr)

    def _bar_data(self, bar_idx: int) -> dict:
        return {
            "open": float(self.data["open"].iloc[bar_idx]),
            "high": float(self.data["high"].iloc[bar_idx]),
            "low": float(self.data["low"].iloc[bar_idx]),
            "close": float(self.data["close"].iloc[bar_idx]),
            "volume": float(self.data["volume"].iloc[bar_idx]),
        }

    def _close_remaining_positions(self) -> None:
        if not self.portfolio.positions:
            return
        last_bar = len(self.data) - 1
        last_close = float(self.data["close"].iloc[last_bar])
        last_time = self.data.index[last_bar]
        for pos in list(self.portfolio.positions):
            self.portfolio._close_position(
                pos, last_close, last_bar, last_time, reason="end_of_data"
            )
