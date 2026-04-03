from dataclasses import dataclass, field
from typing import Optional
import pandas as pd
import numpy as np

from .config import StrategyConfig
from .portfolio import Trade
from .strategy_base import OrderDirection


@dataclass
class BacktestResult:
    """Complete backtest results."""
    strategy_name: str
    symbol: str
    timeframe: str
    date_range: tuple

    # Summary
    net_profit: float
    net_profit_percent: float
    gross_profit: float
    gross_loss: float
    profit_factor: float
    max_drawdown: float
    max_drawdown_percent: float

    # Trade stats
    total_trades: int
    winning_trades: int
    losing_trades: int
    win_rate: float
    avg_trade_pnl: float
    avg_winning_trade: float
    avg_losing_trade: float
    largest_winning_trade: float
    largest_losing_trade: float
    avg_bars_in_trade: float

    # Long/Short
    long_trades: int
    long_win_rate: float
    short_trades: int
    short_win_rate: float

    # Risk metrics
    sharpe_ratio: float
    sortino_ratio: float
    max_consecutive_wins: int
    max_consecutive_losses: int

    # Raw data
    trades: list
    equity_curve: list
    drawdown_curve: list

    initial_capital: float = 100_000.0

    # Buy-and-hold benchmark
    bnh_net_profit: float = 0.0
    bnh_net_profit_percent: float = 0.0
    bnh_max_drawdown_percent: float = 0.0
    bnh_sharpe: float = 0.0
    bnh_equity_curve: list = None

    def show_chart(self, data: pd.DataFrame, strategy=None) -> None:
        """Open an interactive chart in the browser.

        Args:
            data: The OHLCV DataFrame used in the backtest.
            strategy: Optional Strategy instance for indicator overlay detection.
        """
        from .chart import show_chart
        show_chart(self, data, strategy)

    def print_summary(self) -> None:
        """Print formatted summary matching TradingView's strategy tester output."""
        w = 45
        print("\n" + "=" * 60)
        print(f"  Strategy: {self.strategy_name}")
        print(f"  Symbol: {self.symbol}  |  Timeframe: {self.timeframe}")
        print(f"  Period: {self.date_range[0]} to {self.date_range[1]}")
        print("=" * 60)

        print(f"\n{'─── Performance Summary ─────────────────────':─<60}")
        print(f"  {'Net Profit:':{w}} ${self.net_profit:>12,.2f}  ({self.net_profit_percent:>+.2f}%)")
        print(f"  {'Gross Profit:':{w}} ${self.gross_profit:>12,.2f}")
        print(f"  {'Gross Loss:':{w}} ${self.gross_loss:>12,.2f}")
        print(f"  {'Profit Factor:':{w}} {self.profit_factor:>13.3f}")
        print(f"  {'Max Drawdown:':{w}} ${self.max_drawdown:>12,.2f}  ({self.max_drawdown_percent:.2f}%)")

        print(f"\n{'─── Trade Statistics ────────────────────────':─<60}")
        print(f"  {'Total Trades:':{w}} {self.total_trades:>13}")
        print(f"  {'Winning Trades:':{w}} {self.winning_trades:>13}")
        print(f"  {'Losing Trades:':{w}} {self.losing_trades:>13}")
        print(f"  {'Win Rate:':{w}} {self.win_rate:>12.2f}%")
        print(f"  {'Avg Trade P&L:':{w}} ${self.avg_trade_pnl:>12,.2f}")
        print(f"  {'Avg Winning Trade:':{w}} ${self.avg_winning_trade:>12,.2f}")
        print(f"  {'Avg Losing Trade:':{w}} ${self.avg_losing_trade:>12,.2f}")
        print(f"  {'Largest Win:':{w}} ${self.largest_winning_trade:>12,.2f}")
        print(f"  {'Largest Loss:':{w}} ${self.largest_losing_trade:>12,.2f}")
        print(f"  {'Avg Bars in Trade:':{w}} {self.avg_bars_in_trade:>13.1f}")

        print(f"\n{'─── Long / Short Breakdown ─────────────────':─<60}")
        print(f"  {'Long Trades:':{w}} {self.long_trades:>7} ({self.long_win_rate:.1f}% win)")
        print(f"  {'Short Trades:':{w}} {self.short_trades:>7} ({self.short_win_rate:.1f}% win)")

        print(f"\n{'─── Risk Metrics ───────────────────────────':─<60}")
        print(f"  {'Sharpe Ratio:':{w}} {self.sharpe_ratio:>13.3f}")
        print(f"  {'Sortino Ratio:':{w}} {self.sortino_ratio:>13.3f}")
        print(f"  {'Max Consecutive Wins:':{w}} {self.max_consecutive_wins:>13}")
        print(f"  {'Max Consecutive Losses:':{w}} {self.max_consecutive_losses:>13}")

        if self.bnh_equity_curve:
            print(f"\n{'─── Buy & Hold Benchmark ───────────────────':─<60}")
            bnh_sign = "+" if self.bnh_net_profit >= 0 else ""
            strat_sign = "+" if self.net_profit >= 0 else ""
            print(f"  {'B&H Net Profit:':{w}} ${self.bnh_net_profit:>12,.2f}  ({bnh_sign}{self.bnh_net_profit_percent:.2f}%)")
            print(f"  {'B&H Max Drawdown:':{w}} {self.bnh_max_drawdown_percent:>12.2f}%")
            print(f"  {'B&H Sharpe Ratio:':{w}} {self.bnh_sharpe:>13.3f}")
            alpha = self.net_profit_percent - self.bnh_net_profit_percent
            alpha_sign = "+" if alpha >= 0 else ""
            alpha_label = "outperformance" if alpha >= 0 else "underperformance"
            print(f"  {'Strategy Alpha:':{w}} {alpha_sign}{alpha:>12.2f}%  ({alpha_label})")

        print("=" * 60)

    def print_trades(self, max_trades: int = 50) -> None:
        """Print trade list."""
        print(f"\n{'─── Trade List ─────────────────────────────────────────────────────────────':─<90}")
        header = f"  {'#':>4}  {'Dir':>5}  {'Entry':>12}  {'Exit':>12}  {'Qty':>10}  {'P&L':>12}  {'P&L%':>8}  {'Bars':>5}  {'Reason'}"
        print(header)
        print("  " + "─" * 86)

        trades = self.trades[:max_trades]
        for i, t in enumerate(trades, 1):
            dir_str = "LONG" if t.direction == OrderDirection.LONG else "SHORT"
            print(f"  {i:>4}  {dir_str:>5}  {t.entry_price:>12,.2f}  {t.exit_price:>12,.2f}  "
                  f"{t.qty:>10.4f}  {t.pnl:>+12,.2f}  {t.pnl_percent:>+7.2f}%  "
                  f"{t.bars_held:>5}  {t.exit_reason}")

        if len(self.trades) > max_trades:
            print(f"\n  ... and {len(self.trades) - max_trades} more trades")

    def to_dataframe(self) -> pd.DataFrame:
        """Return trades as a DataFrame."""
        if not self.trades:
            return pd.DataFrame()
        records = []
        for t in self.trades:
            records.append({
                "entry_id": t.entry_id,
                "direction": t.direction.value,
                "qty": t.qty,
                "entry_price": t.entry_price,
                "entry_time": t.entry_time,
                "exit_price": t.exit_price,
                "exit_time": t.exit_time,
                "pnl": t.pnl,
                "pnl_percent": t.pnl_percent,
                "commission": t.commission_total,
                "bars_held": t.bars_held,
                "exit_reason": t.exit_reason,
            })
        return pd.DataFrame(records)


class Reporter:
    """Calculates performance metrics from raw trade data."""

    @staticmethod
    def generate(config: StrategyConfig, trades: list, equity_curve: list,
                 data: pd.DataFrame) -> BacktestResult:

        # Infer symbol and timeframe from data
        symbol = config._symbol if hasattr(config, "_symbol") and config._symbol else "UNKNOWN"
        timeframe = Reporter._infer_timeframe(data)
        date_range = (str(data.index[0].date()), str(data.index[-1].date()))

        if not trades:
            return BacktestResult(
                strategy_name=config.title, symbol=symbol, timeframe=timeframe,
                date_range=date_range,
                net_profit=0, net_profit_percent=0, gross_profit=0, gross_loss=0,
                profit_factor=0, max_drawdown=0, max_drawdown_percent=0,
                total_trades=0, winning_trades=0, losing_trades=0, win_rate=0,
                avg_trade_pnl=0, avg_winning_trade=0, avg_losing_trade=0,
                largest_winning_trade=0, largest_losing_trade=0, avg_bars_in_trade=0,
                long_trades=0, long_win_rate=0, short_trades=0, short_win_rate=0,
                sharpe_ratio=0, sortino_ratio=0,
                max_consecutive_wins=0, max_consecutive_losses=0,
                trades=[], equity_curve=equity_curve, drawdown_curve=[],
                initial_capital=config.initial_capital,
            )

        # Basic P&L
        pnls = [t.pnl for t in trades]
        winners = [t for t in trades if t.pnl > 0]
        losers = [t for t in trades if t.pnl <= 0]
        net_profit = sum(pnls)
        gross_profit = sum(t.pnl for t in winners) if winners else 0
        gross_loss = sum(t.pnl for t in losers) if losers else 0

        # Drawdown
        max_dd, max_dd_pct, dd_curve = Reporter._calculate_drawdown(
            equity_curve, config.initial_capital
        )

        # Long/Short breakdown
        long_trades = [t for t in trades if t.direction == OrderDirection.LONG]
        short_trades = [t for t in trades if t.direction == OrderDirection.SHORT]
        long_winners = [t for t in long_trades if t.pnl > 0]
        short_winners = [t for t in short_trades if t.pnl > 0]

        # Consecutive wins/losses
        max_con_wins, max_con_losses = Reporter._consecutive_streaks(trades)

        # Sharpe and Sortino
        sharpe = Reporter._calculate_sharpe(equity_curve)
        sortino = Reporter._calculate_sortino(equity_curve)

        # Buy-and-hold benchmark
        bnh_equity, bnh_profit, bnh_profit_pct, bnh_dd_pct, bnh_sharpe_val = \
            Reporter._buy_and_hold(data, config.initial_capital)

        return BacktestResult(
            strategy_name=config.title,
            symbol=symbol,
            timeframe=timeframe,
            date_range=date_range,
            net_profit=net_profit,
            net_profit_percent=(net_profit / config.initial_capital * 100),
            gross_profit=gross_profit,
            gross_loss=gross_loss,
            profit_factor=Reporter._profit_factor(gross_profit, gross_loss),
            max_drawdown=max_dd,
            max_drawdown_percent=max_dd_pct,
            total_trades=len(trades),
            winning_trades=len(winners),
            losing_trades=len(losers),
            win_rate=(len(winners) / len(trades) * 100) if trades else 0,
            avg_trade_pnl=np.mean(pnls) if pnls else 0,
            avg_winning_trade=np.mean([t.pnl for t in winners]) if winners else 0,
            avg_losing_trade=np.mean([t.pnl for t in losers]) if losers else 0,
            largest_winning_trade=max(pnls) if pnls else 0,
            largest_losing_trade=min(pnls) if pnls else 0,
            avg_bars_in_trade=np.mean([t.bars_held for t in trades]) if trades else 0,
            long_trades=len(long_trades),
            long_win_rate=(len(long_winners) / len(long_trades) * 100) if long_trades else 0,
            short_trades=len(short_trades),
            short_win_rate=(len(short_winners) / len(short_trades) * 100) if short_trades else 0,
            sharpe_ratio=sharpe,
            sortino_ratio=sortino,
            max_consecutive_wins=max_con_wins,
            max_consecutive_losses=max_con_losses,
            trades=trades,
            equity_curve=equity_curve,
            drawdown_curve=dd_curve,
            initial_capital=config.initial_capital,
            bnh_net_profit=bnh_profit,
            bnh_net_profit_percent=bnh_profit_pct,
            bnh_max_drawdown_percent=bnh_dd_pct,
            bnh_sharpe=bnh_sharpe_val,
            bnh_equity_curve=bnh_equity,
        )

    @staticmethod
    def _buy_and_hold(data: pd.DataFrame, initial_capital: float):
        """Calculate buy-and-hold benchmark: buy on first bar, hold to last bar."""
        closes = data["close"].values
        if len(closes) < 2:
            return [], 0.0, 0.0, 0.0, 0.0

        # Shares bought at first close
        first_close = closes[0]
        shares = initial_capital / first_close

        # Equity curve: shares * close_price at each bar
        bnh_equity = [round(shares * c, 2) for c in closes]

        bnh_profit = bnh_equity[-1] - initial_capital
        bnh_profit_pct = (bnh_profit / initial_capital) * 100

        # Max drawdown
        equity_arr = np.array(bnh_equity)
        peak = np.maximum.accumulate(equity_arr)
        dd_pct_arr = np.where(peak > 0, (peak - equity_arr) / peak * 100.0, 0.0)
        bnh_dd_pct = float(dd_pct_arr.max())

        # Sharpe
        bnh_sharpe_val = Reporter._calculate_sharpe(bnh_equity)

        return bnh_equity, round(bnh_profit, 2), round(bnh_profit_pct, 2), \
               round(bnh_dd_pct, 2), round(bnh_sharpe_val, 3)

    @staticmethod
    def _calculate_drawdown(equity_curve: list, initial_capital: float):
        if not equity_curve:
            return 0.0, 0.0, []
        equity = np.array(equity_curve)
        peak = np.maximum.accumulate(equity)
        drawdown = peak - equity
        drawdown_pct = np.where(peak > 0, drawdown / peak * 100.0, 0.0)
        max_dd = float(drawdown.max())
        max_dd_pct = float(drawdown_pct.max())
        return max_dd, max_dd_pct, drawdown.tolist()

    @staticmethod
    def _calculate_sharpe(equity_curve: list, risk_free_rate: float = 0.0,
                          periods_per_year: int = 252) -> float:
        if len(equity_curve) < 2:
            return 0.0
        returns = pd.Series(equity_curve).pct_change().dropna()
        if returns.std() == 0:
            return 0.0
        excess = returns.mean() - risk_free_rate / periods_per_year
        return float(excess / returns.std() * np.sqrt(periods_per_year))

    @staticmethod
    def _calculate_sortino(equity_curve: list, risk_free_rate: float = 0.0,
                           periods_per_year: int = 252) -> float:
        if len(equity_curve) < 2:
            return 0.0
        returns = pd.Series(equity_curve).pct_change().dropna()
        downside = returns[returns < 0]
        if len(downside) == 0 or downside.std() == 0:
            return 0.0
        excess = returns.mean() - risk_free_rate / periods_per_year
        return float(excess / downside.std() * np.sqrt(periods_per_year))

    @staticmethod
    def _profit_factor(gross_profit: float, gross_loss: float) -> float:
        abs_loss = abs(gross_loss)
        if abs_loss == 0:
            return float("inf") if gross_profit > 0 else 0.0
        return gross_profit / abs_loss

    @staticmethod
    def _consecutive_streaks(trades: list):
        if not trades:
            return 0, 0
        max_wins = max_losses = 0
        cur_wins = cur_losses = 0
        for t in trades:
            if t.pnl > 0:
                cur_wins += 1
                cur_losses = 0
                max_wins = max(max_wins, cur_wins)
            else:
                cur_losses += 1
                cur_wins = 0
                max_losses = max(max_losses, cur_losses)
        return max_wins, max_losses

    @staticmethod
    def _infer_timeframe(data: pd.DataFrame) -> str:
        if len(data) < 2:
            return "Unknown"
        diffs = pd.Series(data.index).diff().dropna()
        median_diff = diffs.median()
        minutes = median_diff.total_seconds() / 60

        if minutes < 2:
            return "1m"
        elif minutes < 6:
            return "5m"
        elif minutes < 20:
            return "15m"
        elif minutes < 45:
            return "30m"
        elif minutes < 120:
            return "1H"
        elif minutes < 300:
            return "4H"
        elif minutes < 1500:
            return "1D"
        elif minutes < 11000:
            return "1W"
        else:
            return "1M"
