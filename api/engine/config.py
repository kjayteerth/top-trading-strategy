from dataclasses import dataclass
from enum import Enum
from typing import Optional


class QtyType(Enum):
    FIXED = "fixed"
    CASH = "cash"
    PERCENT_OF_EQUITY = "percent_of_equity"


class CommissionType(Enum):
    PERCENT = "percent"
    FIXED = "fixed"


class Direction(Enum):
    LONG = "long"
    SHORT = "short"
    BOTH = "both"


@dataclass
class StrategyConfig:
    """Mirrors PineScript strategy() declaration parameters."""
    title: str = "Untitled Strategy"
    initial_capital: float = 100_000.0
    currency: str = "USD"

    # Order sizing
    default_qty_type: QtyType = QtyType.FIXED
    default_qty_value: float = 1.0

    # Commission & slippage
    commission_type: CommissionType = CommissionType.PERCENT
    commission_value: float = 0.1
    slippage: int = 0

    # Position rules
    pyramiding: int = 1
    direction: Direction = Direction.BOTH

    # Order execution
    process_orders_on_close: bool = False  # True = fill at bar close, False = fill at next bar open

    # Price precision
    tick_size: float = 0.0  # 0 = no rounding; e.g. 0.05 for NIFTY

    # Backtest range
    start_date: Optional[str] = None
    end_date: Optional[str] = None
