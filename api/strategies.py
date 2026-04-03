"""
Preset strategies for the Strategy Tester demo.
These are built-in strategies users can select without uploading code.
"""

import pandas as pd
from engine.strategy_base import Strategy, OrderDirection
from engine.config import StrategyConfig, QtyType, CommissionType, Direction
from engine.indicators import Indicators


class RSIMeanReversion(Strategy):
    """Buy when RSI(2) drops below 10 (oversold), sell when above 90."""
    RSI_LENGTH = 2
    RSI_ENTRY = 10
    RSI_EXIT = 90

    def config(self) -> StrategyConfig:
        return StrategyConfig(
            title="RSI(2) Mean Reversion",
            initial_capital=100_000,
            default_qty_type=QtyType.PERCENT_OF_EQUITY,
            default_qty_value=100.0,
            commission_type=CommissionType.PERCENT,
            commission_value=0.1,
            direction=Direction.LONG,
            process_orders_on_close=True,
        )

    def init(self, data: pd.DataFrame) -> None:
        self.rsi = self.ta.rsi(data["close"], self.RSI_LENGTH)
        self.sma200 = self.ta.sma(data["close"], 200)

    def next(self) -> None:
        i = self.bar_index
        if pd.isna(self.rsi.iloc[i]) or pd.isna(self.sma200.iloc[i]):
            return
        # Only trade above 200 SMA (trend filter)
        if self.close_price > self.sma200.iloc[i]:
            if self.rsi.iloc[i] < self.RSI_ENTRY and self.is_flat:
                self.entry("Long", OrderDirection.LONG)
        if self.rsi.iloc[i] > self.RSI_EXIT and self.is_long:
            self.close("Long")


class EMACrossover(Strategy):
    """Classic EMA crossover: buy when fast crosses above slow."""
    EMA_FAST = 9
    EMA_SLOW = 21

    def config(self) -> StrategyConfig:
        return StrategyConfig(
            title="EMA Crossover (9/21)",
            initial_capital=100_000,
            default_qty_type=QtyType.PERCENT_OF_EQUITY,
            default_qty_value=100.0,
            commission_type=CommissionType.PERCENT,
            commission_value=0.1,
            direction=Direction.BOTH,
        )

    def init(self, data: pd.DataFrame) -> None:
        self.fast = self.ta.ema(data["close"], self.EMA_FAST)
        self.slow = self.ta.ema(data["close"], self.EMA_SLOW)
        self.cross_up = self.ta.crossover(self.fast, self.slow)
        self.cross_down = self.ta.crossunder(self.fast, self.slow)

    def next(self) -> None:
        i = self.bar_index
        if self.cross_up.iloc[i]:
            self.entry("Long", OrderDirection.LONG)
        if self.cross_down.iloc[i]:
            self.entry("Short", OrderDirection.SHORT)


class BollingerBandsMeanReversion(Strategy):
    """Buy when price crosses below lower Bollinger Band, sell at middle band."""
    BB_LENGTH = 20
    BB_MULT = 2.0

    def config(self) -> StrategyConfig:
        return StrategyConfig(
            title="Bollinger Bands Mean Reversion",
            initial_capital=100_000,
            default_qty_type=QtyType.PERCENT_OF_EQUITY,
            default_qty_value=100.0,
            commission_type=CommissionType.PERCENT,
            commission_value=0.1,
            direction=Direction.LONG,
            process_orders_on_close=True,
        )

    def init(self, data: pd.DataFrame) -> None:
        self.bb_upper, self.bb_basis, self.bb_lower = self.ta.bb(
            data["close"], self.BB_LENGTH, self.BB_MULT
        )
        self.cross_below = self.ta.crossunder(
            pd.Series(data["close"].values, index=data.index), self.bb_lower
        )

    def next(self) -> None:
        i = self.bar_index
        if pd.isna(self.bb_lower.iloc[i]):
            return
        if self.cross_below.iloc[i] and self.is_flat:
            self.entry("Long", OrderDirection.LONG)
        if self.is_long and self.close_price > self.bb_basis.iloc[i]:
            self.close("Long")


class MACDStrategy(Strategy):
    """MACD crossover: buy when MACD crosses above signal, sell when below."""
    FAST = 12
    SLOW = 26
    SIGNAL = 9

    def config(self) -> StrategyConfig:
        return StrategyConfig(
            title="MACD Crossover",
            initial_capital=100_000,
            default_qty_type=QtyType.PERCENT_OF_EQUITY,
            default_qty_value=100.0,
            commission_type=CommissionType.PERCENT,
            commission_value=0.1,
            direction=Direction.BOTH,
        )

    def init(self, data: pd.DataFrame) -> None:
        self.macd_line, self.signal_line, self.hist = self.ta.macd(
            data["close"], self.FAST, self.SLOW, self.SIGNAL
        )
        self.cross_up = self.ta.crossover(self.macd_line, self.signal_line)
        self.cross_down = self.ta.crossunder(self.macd_line, self.signal_line)

    def next(self) -> None:
        i = self.bar_index
        if self.cross_up.iloc[i]:
            self.entry("Long", OrderDirection.LONG)
        if self.cross_down.iloc[i]:
            self.entry("Short", OrderDirection.SHORT)


class SupertrendStrategy(Strategy):
    """Supertrend trend-following: trade direction changes."""
    FACTOR = 3.0
    ATR_PERIOD = 10

    def config(self) -> StrategyConfig:
        return StrategyConfig(
            title="Supertrend",
            initial_capital=100_000,
            default_qty_type=QtyType.PERCENT_OF_EQUITY,
            default_qty_value=100.0,
            commission_type=CommissionType.PERCENT,
            commission_value=0.1,
            direction=Direction.BOTH,
        )

    def init(self, data: pd.DataFrame) -> None:
        self.st_line, self.st_dir = self.ta.supertrend(
            data["high"], data["low"], data["close"],
            factor=self.FACTOR, atr_period=self.ATR_PERIOD,
        )
        self.dir_change = self.ta.change(self.st_dir)

    def next(self) -> None:
        i = self.bar_index
        chg = self.dir_change.iloc[i]
        if pd.isna(chg):
            return
        if chg < 0:
            self.entry("Long", OrderDirection.LONG)
        if chg > 0:
            self.entry("Short", OrderDirection.SHORT)


# Registry of available strategies
PRESET_STRATEGIES = {
    "rsi2": {"class": RSIMeanReversion, "name": "RSI(2) Mean Reversion", "desc": "Buy oversold RSI(2) < 10 above 200 SMA, sell at RSI > 90"},
    "ema_cross": {"class": EMACrossover, "name": "EMA Crossover (9/21)", "desc": "Buy when 9 EMA crosses above 21 EMA, reverse on cross below"},
    "bollinger": {"class": BollingerBandsMeanReversion, "name": "Bollinger Bands Mean Reversion", "desc": "Buy at lower band, sell at middle band"},
    "macd": {"class": MACDStrategy, "name": "MACD Crossover", "desc": "Trade MACD/Signal line crossovers"},
    "supertrend": {"class": SupertrendStrategy, "name": "Supertrend", "desc": "Trade Supertrend direction changes (factor=3, ATR=10)"},
}
