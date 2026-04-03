from abc import ABC, abstractmethod
from dataclasses import dataclass
from enum import Enum
from typing import Optional
import pandas as pd

from .config import StrategyConfig
from .indicators import Indicators


class OrderDirection(Enum):
    LONG = "long"
    SHORT = "short"


@dataclass
class OrderRequest:
    """Internal representation of a strategy order."""
    id: str
    action: str                              # "entry", "close", "exit"
    direction: Optional[OrderDirection] = None
    qty: Optional[float] = None
    limit: Optional[float] = None
    stop: Optional[float] = None
    comment: str = ""
    from_entry: str = ""
    # For strategy.exit()
    profit: Optional[float] = None
    loss: Optional[float] = None
    trail_points: Optional[float] = None
    trail_offset: Optional[float] = None
    # For partial close (strategy.close with qty_percent)
    qty_percent: Optional[float] = None


class Strategy(ABC):
    """
    Abstract base class for all trading strategies.
    Mirrors PineScript's strategy execution model.

    Subclasses implement:
        config() -> StrategyConfig
        init(data)  -> pre-compute indicators
        next()      -> per-bar logic, call self.entry/close/exit

    PineScript mapping:
        strategy.entry()  --> self.entry()
        strategy.close()  --> self.close()
        strategy.exit()   --> self.exit()
        strategy.long     --> OrderDirection.LONG
        strategy.short    --> OrderDirection.SHORT
        close             --> self.close_price
        open              --> self.open_price
        high              --> self.high_price
        low               --> self.low_price
        volume            --> self.volume_val
        bar_index         --> self.bar_index
    """

    def __init__(self):
        self._orders: list[OrderRequest] = []
        self._data: Optional[pd.DataFrame] = None
        self._bar_index: int = 0
        self.ta = Indicators
        # Portfolio reference (set by backtester)
        self._portfolio = None

    # ── Current bar data properties ──────────────────────────────────

    @property
    def bar_index(self) -> int:
        return self._bar_index

    @property
    def open_price(self) -> float:
        return float(self._data["open"].iloc[self._bar_index])

    @property
    def high_price(self) -> float:
        return float(self._data["high"].iloc[self._bar_index])

    @property
    def low_price(self) -> float:
        return float(self._data["low"].iloc[self._bar_index])

    @property
    def close_price(self) -> float:
        return float(self._data["close"].iloc[self._bar_index])

    @property
    def volume_val(self) -> float:
        return float(self._data["volume"].iloc[self._bar_index])

    @property
    def time(self):
        return self._data.index[self._bar_index]

    # ── Position info (for strategies that check position state) ─────

    @property
    def position_size(self) -> float:
        if self._portfolio is None:
            return 0.0
        return self._portfolio.position_size

    @property
    def is_long(self) -> bool:
        if self._portfolio is None:
            return False
        return self._portfolio.is_long

    @property
    def is_short(self) -> bool:
        if self._portfolio is None:
            return False
        return self._portfolio.is_short

    @property
    def is_flat(self) -> bool:
        return not self.is_long and not self.is_short

    # ── Order methods (mirrors PineScript strategy.*) ────────────────

    def entry(self, id: str, direction: OrderDirection,
              qty: Optional[float] = None,
              limit: Optional[float] = None,
              stop: Optional[float] = None,
              comment: str = "") -> None:
        self._orders.append(OrderRequest(
            id=id, action="entry", direction=direction,
            qty=qty, limit=limit, stop=stop, comment=comment
        ))

    def close(self, id: str, comment: str = "",
              qty_percent: Optional[float] = None) -> None:
        self._orders.append(OrderRequest(
            id=id, action="close", comment=comment,
            qty_percent=qty_percent,
        ))

    def close_all(self, comment: str = "") -> None:
        self._orders.append(OrderRequest(
            id="__all__", action="close", comment=comment
        ))

    def exit(self, id: str, from_entry: str,
             profit: Optional[float] = None,
             loss: Optional[float] = None,
             limit: Optional[float] = None,
             stop: Optional[float] = None,
             trail_points: Optional[float] = None,
             trail_offset: Optional[float] = None,
             qty: Optional[float] = None,
             comment: str = "") -> None:
        self._orders.append(OrderRequest(
            id=id, action="exit", from_entry=from_entry,
            qty=qty, limit=limit, stop=stop,
            profit=profit, loss=loss,
            trail_points=trail_points, trail_offset=trail_offset,
            comment=comment
        ))

    # ── Lifecycle methods (subclass implements) ──────────────────────

    @abstractmethod
    def config(self) -> StrategyConfig:
        ...

    @abstractmethod
    def init(self, data: pd.DataFrame) -> None:
        ...

    @abstractmethod
    def next(self) -> None:
        ...

    # ── Internal (called by Backtester) ──────────────────────────────

    def _set_data(self, data: pd.DataFrame) -> None:
        self._data = data

    def _set_bar_index(self, idx: int) -> None:
        self._bar_index = idx
        self._orders.clear()

    def _get_pending_orders(self) -> list[OrderRequest]:
        return list(self._orders)
