"""
Custom Index Builder API — FastAPI backend for TopTradingStrategy.com
Fetches stock data via yfinance, computes weighted index series and statistics.

Run with: uvicorn main:app --port 8000 --reload
Docs at:  http://localhost:8000/docs
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, field_validator
import yfinance as yf
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from typing import Optional

app = FastAPI(title="Custom Index Builder API", version="1.0.0")

import os

ALLOWED_ORIGINS = os.environ.get("ALLOWED_ORIGINS", "*").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------- Models ----------

class TickerWeight(BaseModel):
    symbol: str
    weight: float  # percentage, e.g. 30 means 30%

class IndexRequest(BaseModel):
    tickers: list[TickerWeight]
    period: str = "1Y"  # 1M, 3M, 6M, 1Y, 5Y, or "custom"
    start: Optional[str] = None  # YYYY-MM-DD, only if period == "custom"
    end: Optional[str] = None
    benchmark: Optional[str] = None  # e.g. "SPY"

    @field_validator("tickers")
    @classmethod
    def validate_tickers(cls, v):
        if len(v) < 2:
            raise ValueError("At least 2 tickers required")
        total = sum(t.weight for t in v)
        if abs(total - 100) > 0.5:
            raise ValueError(f"Weights must sum to 100%, got {total:.1f}%")
        return v

# ---------- Helpers ----------

PERIOD_MAP = {
    "1M": 30,
    "3M": 90,
    "6M": 180,
    "1Y": 365,
    "5Y": 365 * 5,
}

def get_date_range(period: str, start: Optional[str], end: Optional[str]):
    if period == "custom" and start and end:
        return start, end
    days = PERIOD_MAP.get(period, 365)
    end_date = datetime.now().strftime("%Y-%m-%d")
    start_date = (datetime.now() - timedelta(days=days)).strftime("%Y-%m-%d")
    return start_date, end_date


def compute_stats(series: pd.Series) -> dict:
    """Compute performance stats from a price/index level series."""
    if len(series) < 2:
        return {
            "total_return": 0, "annualized_return": 0,
            "max_drawdown": 0, "volatility": 0, "sharpe_ratio": 0,
        }

    total_return = (series.iloc[-1] / series.iloc[0] - 1) * 100
    trading_days = len(series)
    years = trading_days / 252
    annualized_return = ((series.iloc[-1] / series.iloc[0]) ** (1 / max(years, 0.01)) - 1) * 100 if years > 0 else 0

    # Max drawdown
    running_max = series.cummax()
    drawdown = (series - running_max) / running_max
    max_drawdown = drawdown.min() * 100

    # Volatility and Sharpe
    daily_returns = series.pct_change().dropna()
    volatility = daily_returns.std() * np.sqrt(252) * 100
    sharpe_ratio = (annualized_return / volatility) if volatility > 0 else 0

    return {
        "total_return": round(total_return, 2),
        "annualized_return": round(annualized_return, 2),
        "max_drawdown": round(max_drawdown, 2),
        "volatility": round(volatility, 2),
        "sharpe_ratio": round(sharpe_ratio, 2),
    }


def series_to_chart_data(series: pd.Series) -> list[dict]:
    """Convert pandas Series with DatetimeIndex to Lightweight Charts format."""
    return [
        {"time": idx.strftime("%Y-%m-%d"), "value": round(float(val), 2)}
        for idx, val in series.items()
        if not np.isnan(val)
    ]


# ---------- Endpoints ----------

@app.get("/api/validate-ticker")
async def validate_ticker(symbol: str):
    """Check if a ticker symbol is valid and return its name."""
    symbol = symbol.strip().upper()
    if not symbol or len(symbol) > 10:
        return {"valid": False, "name": "", "symbol": symbol}

    try:
        ticker = yf.Ticker(symbol)
        info = ticker.info
        name = info.get("shortName") or info.get("longName") or ""
        # yfinance returns info even for invalid tickers, but with no price data
        if not name and not info.get("regularMarketPrice"):
            return {"valid": False, "name": "", "symbol": symbol}
        return {"valid": True, "name": name, "symbol": symbol}
    except Exception:
        return {"valid": False, "name": "", "symbol": symbol}


@app.post("/api/index-data")
async def get_index_data(req: IndexRequest):
    """Compute weighted custom index and optional benchmark."""
    start_date, end_date = get_date_range(req.period, req.start, req.end)

    # Collect all symbols to download (tickers + benchmark)
    symbols = [t.symbol.upper() for t in req.tickers]
    weights = {t.symbol.upper(): t.weight / 100.0 for t in req.tickers}

    all_symbols = list(symbols)
    if req.benchmark:
        bench_sym = req.benchmark.strip().upper()
        if bench_sym not in all_symbols:
            all_symbols.append(bench_sym)
    else:
        bench_sym = None

    # Download all data in one batch
    try:
        data = yf.download(
            all_symbols,
            start=start_date,
            end=end_date,
            auto_adjust=True,
            progress=False,
            threads=True,
        )
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Failed to fetch market data: {str(e)}")

    if data.empty:
        raise HTTPException(status_code=404, detail="No data returned for the given tickers and date range")

    # Extract close prices
    if len(all_symbols) == 1:
        # yfinance returns flat columns for single ticker
        close = data[["Close"]].copy()
        close.columns = [all_symbols[0]]
    else:
        close = data["Close"].copy()

    # Drop rows where ANY ticker has NaN (inner join on dates)
    close = close.dropna()

    if len(close) < 2:
        raise HTTPException(status_code=400, detail="Insufficient overlapping data for the selected tickers and period")

    # Compute weighted index
    # Daily returns for each ticker
    daily_returns = close[symbols].pct_change()

    # Weighted daily returns
    weighted_returns = pd.Series(0.0, index=daily_returns.index)
    warnings_list = []

    for sym in symbols:
        if sym not in daily_returns.columns:
            warnings_list.append(f"No data for {sym}")
            continue
        weighted_returns += daily_returns[sym] * weights[sym]

    # Cumulative index level (start at 100)
    index_level = (1 + weighted_returns).cumprod() * 100
    index_level.iloc[0] = 100  # fix first value

    # Build response
    response = {
        "index_series": series_to_chart_data(index_level),
        "stats": compute_stats(index_level),
        "warnings": warnings_list,
    }

    # Benchmark
    if bench_sym and bench_sym in close.columns:
        bench_prices = close[bench_sym]
        bench_normalized = bench_prices / bench_prices.iloc[0] * 100
        response["benchmark_series"] = series_to_chart_data(bench_normalized)
        response["benchmark_stats"] = compute_stats(bench_normalized)
        response["benchmark_symbol"] = bench_sym

    return response


# ---------- Market Scanner ----------

# S&P 100 tickers (most liquid US large-caps)
SP100_TICKERS = [
    "AAPL", "ABBV", "ABT", "ACN", "ADBE", "AIG", "AMD", "AMGN", "AMT", "AMZN",
    "AVGO", "AXP", "BA", "BAC", "BK", "BKNG", "BLK", "BMY", "BRK-B", "C",
    "CAT", "CHTR", "CL", "CMCSA", "COF", "COP", "COST", "CRM", "CSCO", "CVS",
    "CVX", "DE", "DHR", "DIS", "DOW", "DUK", "EMR", "EXC", "F", "FDX",
    "GD", "GE", "GILD", "GM", "GOOG", "GOOGL", "GS", "HD", "HON", "IBM",
    "INTC", "INTU", "ISRG", "JNJ", "JPM", "KHC", "KO", "LIN", "LLY", "LMT",
    "LOW", "MA", "MCD", "MDLZ", "MDT", "MET", "META", "MMM", "MO", "MRK",
    "MS", "MSFT", "NEE", "NFLX", "NKE", "NOW", "NVDA", "ORCL", "PEP", "PFE",
    "PG", "PM", "PYPL", "QCOM", "RTX", "SBUX", "SCHW", "SO", "SPG", "T",
    "TGT", "TMO", "TMUS", "TSLA", "TXN", "UNH", "UNP", "UPS", "USB", "V",
    "VZ", "WFC", "WMT", "XOM",
]

# Simple in-memory cache: { "YYYY-MM-DD": response_dict }
_scanner_cache: dict = {}


def compute_rsi(series: pd.Series, period: int = 2) -> pd.Series:
    """Compute RSI for a given period."""
    delta = series.diff()
    gain = delta.where(delta > 0, 0.0)
    loss = -delta.where(delta < 0, 0.0)
    avg_gain = gain.rolling(window=period, min_periods=period).mean()
    avg_loss = loss.rolling(window=period, min_periods=period).mean()
    rs = avg_gain / avg_loss.replace(0, np.nan)
    rsi = 100 - (100 / (1 + rs))
    return rsi


def compute_ibs(high: pd.Series, low: pd.Series, close: pd.Series) -> pd.Series:
    """Compute Internal Bar Strength: (Close - Low) / (High - Low)."""
    range_hl = high - low
    return (close - low) / range_hl.replace(0, np.nan)


@app.get("/api/scanner")
async def market_scanner():
    """Scan S&P 100 stocks for RSI(2), Bollinger Bands, and IBS signals."""
    import time
    start_time = time.time()

    today = datetime.now().strftime("%Y-%m-%d")

    # Return cached results if available
    if today in _scanner_cache:
        cached = _scanner_cache[today]
        cached["from_cache"] = True
        return cached

    # Download ~250 trading days of data (enough for 200-SMA + 20-day BB)
    start_date = (datetime.now() - timedelta(days=400)).strftime("%Y-%m-%d")

    try:
        data = yf.download(
            SP100_TICKERS,
            start=start_date,
            end=None,  # up to today
            auto_adjust=True,
            progress=False,
            threads=True,
        )
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Failed to fetch market data: {str(e)}")

    if data.empty:
        raise HTTPException(status_code=404, detail="No market data returned")

    close = data["Close"]
    high = data["High"]
    low = data["Low"]

    rsi2_signals = []
    bollinger_signals = []
    ibs_signals = []

    for sym in SP100_TICKERS:
        try:
            if sym not in close.columns:
                continue

            c = close[sym].dropna()
            h = high[sym].dropna()
            l = low[sym].dropna()

            if len(c) < 201:  # need 200 days for SMA
                continue

            price = round(float(c.iloc[-1]), 2)
            prev_price = float(c.iloc[-2])
            change_pct = round((price / prev_price - 1) * 100, 2)

            # Get company name (use ticker as fallback)
            name = sym

            # --- RSI(2) Signal ---
            rsi = compute_rsi(c, 2)
            rsi_val = float(rsi.iloc[-1]) if not np.isnan(rsi.iloc[-1]) else 999
            sma200 = float(c.rolling(200).mean().iloc[-1])
            above_sma200 = price > sma200

            if rsi_val < 10 and above_sma200:
                rsi2_signals.append({
                    "symbol": sym,
                    "name": name,
                    "price": price,
                    "rsi2": round(rsi_val, 1),
                    "change_pct": change_pct,
                    "sma200": round(sma200, 2),
                    "above_sma200": True,
                })

            # --- Bollinger Bands Signal ---
            sma20 = c.rolling(20).mean()
            std20 = c.rolling(20).std()
            bb_lower = sma20 - 2 * std20
            bb_middle = sma20

            # Signal: yesterday closed below lower BB, today closed back inside (above lower BB)
            if len(c) >= 3:
                yesterday_below = float(c.iloc[-2]) < float(bb_lower.iloc[-2])
                today_inside = price > float(bb_lower.iloc[-1])
                if yesterday_below and today_inside:
                    bollinger_signals.append({
                        "symbol": sym,
                        "name": name,
                        "price": price,
                        "bb_lower": round(float(bb_lower.iloc[-1]), 2),
                        "bb_middle": round(float(bb_middle.iloc[-1]), 2),
                        "change_pct": change_pct,
                    })

            # --- IBS Signal ---
            if len(h) >= 2 and len(l) >= 2:
                ibs_val = compute_ibs(h, l, c)
                # Use previous day's IBS (signal for today's open entry)
                prev_ibs = float(ibs_val.iloc[-2]) if not np.isnan(ibs_val.iloc[-2]) else 999
                if prev_ibs < 0.20:
                    ibs_signals.append({
                        "symbol": sym,
                        "name": name,
                        "price": price,
                        "ibs": round(prev_ibs, 3),
                        "change_pct": change_pct,
                    })

        except Exception:
            continue  # skip problematic tickers silently

    # Sort by signal strength
    rsi2_signals.sort(key=lambda x: x["rsi2"])
    bollinger_signals.sort(key=lambda x: x["change_pct"])
    ibs_signals.sort(key=lambda x: x["ibs"])

    duration_ms = round((time.time() - start_time) * 1000)

    # Determine market status (simple: US market hours 9:30-16:00 ET)
    from datetime import timezone
    now_utc = datetime.now(timezone.utc)
    et_hour = (now_utc.hour - 4) % 24  # rough ET offset
    is_weekend = now_utc.weekday() >= 5
    market_open = not is_weekend and 9 <= et_hour < 16

    response = {
        "scan_date": today,
        "market_status": "open" if market_open else "closed",
        "rsi2_signals": rsi2_signals,
        "bollinger_signals": bollinger_signals,
        "ibs_signals": ibs_signals,
        "universe_size": len(SP100_TICKERS),
        "scan_duration_ms": duration_ms,
        "from_cache": False,
    }

    # Cache today's results
    _scanner_cache.clear()  # only keep one day
    _scanner_cache[today] = response

    return response


# ---------- Stock Screener ----------

# Cache for full indicator data: { "YYYY-MM-DD": list[dict] }
_screener_cache: dict = {}


@app.get("/api/screener")
async def stock_screener(
    rsi2_min: Optional[float] = None,
    rsi2_max: Optional[float] = None,
    above_sma200: Optional[bool] = None,
    ibs_max: Optional[float] = None,
    ibs_min: Optional[float] = None,
    bb_position: Optional[str] = None,  # "below_lower", "inside", "above_upper"
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    change_min: Optional[float] = None,
    change_max: Optional[float] = None,
    sort_by: str = "symbol",
    sort_dir: str = "asc",
):
    """Screen S&P 100 stocks by technical indicators with flexible filters."""
    import time
    start_time = time.time()

    today = datetime.now().strftime("%Y-%m-%d")

    # Check cache for pre-computed indicator data
    if today not in _screener_cache:
        # Compute all indicators for all stocks
        start_date = (datetime.now() - timedelta(days=400)).strftime("%Y-%m-%d")

        try:
            data = yf.download(
                SP100_TICKERS,
                start=start_date,
                end=None,
                auto_adjust=True,
                progress=False,
                threads=True,
            )
        except Exception as e:
            raise HTTPException(status_code=502, detail=f"Failed to fetch market data: {str(e)}")

        if data.empty:
            raise HTTPException(status_code=404, detail="No market data returned")

        close = data["Close"]
        high = data["High"]
        low = data["Low"]
        volume = data["Volume"]

        all_stocks = []

        for sym in SP100_TICKERS:
            try:
                if sym not in close.columns:
                    continue

                c = close[sym].dropna()
                h = high[sym].dropna()
                l = low[sym].dropna()
                v = volume[sym].dropna()

                if len(c) < 201:
                    continue

                price = round(float(c.iloc[-1]), 2)
                prev_price = float(c.iloc[-2])
                change_pct = round((price / prev_price - 1) * 100, 2)

                # RSI(2)
                rsi = compute_rsi(c, 2)
                rsi2_val = round(float(rsi.iloc[-1]), 1) if not np.isnan(rsi.iloc[-1]) else None

                # RSI(14)
                rsi14 = compute_rsi(c, 14)
                rsi14_val = round(float(rsi14.iloc[-1]), 1) if not np.isnan(rsi14.iloc[-1]) else None

                # SMA(200)
                sma200_val = round(float(c.rolling(200).mean().iloc[-1]), 2)
                is_above_sma200 = price > sma200_val

                # IBS
                ibs_series = compute_ibs(h, l, c)
                ibs_val = round(float(ibs_series.iloc[-1]), 3) if not np.isnan(ibs_series.iloc[-1]) else None

                # Bollinger Bands
                sma20 = c.rolling(20).mean()
                std20 = c.rolling(20).std()
                bb_lower_val = round(float((sma20 - 2 * std20).iloc[-1]), 2)
                bb_middle_val = round(float(sma20.iloc[-1]), 2)
                bb_upper_val = round(float((sma20 + 2 * std20).iloc[-1]), 2)

                if price < bb_lower_val:
                    bb_pos = "below_lower"
                elif price > bb_upper_val:
                    bb_pos = "above_upper"
                else:
                    bb_pos = "inside"

                # Volume ratio (today vs 20-day avg)
                vol_avg = float(v.rolling(20).mean().iloc[-1])
                vol_ratio = round(float(v.iloc[-1]) / vol_avg, 2) if vol_avg > 0 else 1.0

                all_stocks.append({
                    "symbol": sym,
                    "name": sym,  # ticker as name fallback
                    "price": price,
                    "change_pct": change_pct,
                    "rsi2": rsi2_val,
                    "rsi14": rsi14_val,
                    "sma200": sma200_val,
                    "above_sma200": is_above_sma200,
                    "ibs": ibs_val,
                    "bb_lower": bb_lower_val,
                    "bb_middle": bb_middle_val,
                    "bb_upper": bb_upper_val,
                    "bb_position": bb_pos,
                    "volume_ratio": vol_ratio,
                })

            except Exception:
                continue

        # Cache
        _screener_cache.clear()
        _screener_cache[today] = all_stocks

    # Start with cached data
    results = list(_screener_cache[today])

    # Apply filters
    filters_applied = {}

    if rsi2_max is not None:
        results = [s for s in results if s["rsi2"] is not None and s["rsi2"] <= rsi2_max]
        filters_applied["rsi2_max"] = rsi2_max
    if rsi2_min is not None:
        results = [s for s in results if s["rsi2"] is not None and s["rsi2"] >= rsi2_min]
        filters_applied["rsi2_min"] = rsi2_min
    if above_sma200 is not None:
        results = [s for s in results if s["above_sma200"] == above_sma200]
        filters_applied["above_sma200"] = above_sma200
    if ibs_max is not None:
        results = [s for s in results if s["ibs"] is not None and s["ibs"] <= ibs_max]
        filters_applied["ibs_max"] = ibs_max
    if ibs_min is not None:
        results = [s for s in results if s["ibs"] is not None and s["ibs"] >= ibs_min]
        filters_applied["ibs_min"] = ibs_min
    if bb_position is not None:
        results = [s for s in results if s["bb_position"] == bb_position]
        filters_applied["bb_position"] = bb_position
    if min_price is not None:
        results = [s for s in results if s["price"] >= min_price]
        filters_applied["min_price"] = min_price
    if max_price is not None:
        results = [s for s in results if s["price"] <= max_price]
        filters_applied["max_price"] = max_price
    if change_min is not None:
        results = [s for s in results if s["change_pct"] >= change_min]
        filters_applied["change_min"] = change_min
    if change_max is not None:
        results = [s for s in results if s["change_pct"] <= change_max]
        filters_applied["change_max"] = change_max

    # Sort
    sort_key = sort_by if sort_by in ("rsi2", "rsi14", "ibs", "change_pct", "price", "volume_ratio", "symbol") else "symbol"
    reverse = sort_dir == "desc"

    def safe_sort(item):
        val = item.get(sort_key)
        if val is None:
            return float('inf') if not reverse else float('-inf')
        return val

    results.sort(key=safe_sort, reverse=reverse)

    duration_ms = round((time.time() - start_time) * 1000)

    return {
        "scan_date": today,
        "results": results,
        "total": len(results),
        "universe_size": len(SP100_TICKERS),
        "filters_applied": filters_applied,
        "scan_duration_ms": duration_ms,
    }


# ---------- Strategy Tester ----------

from strategies import PRESET_STRATEGIES
from engine import Backtester
from engine.strategy_base import OrderDirection as OD
import io as _io
from contextlib import redirect_stdout as _redirect


class BacktestRequest(BaseModel):
    ticker: str
    strategy: str  # key from PRESET_STRATEGIES
    period: str = "1Y"
    start: Optional[str] = None
    end: Optional[str] = None


@app.get("/api/strategies")
async def list_strategies():
    """List available preset strategies for the demo."""
    return [
        {"id": k, "name": v["name"], "desc": v["desc"]}
        for k, v in PRESET_STRATEGIES.items()
    ]


@app.post("/api/backtest")
async def run_backtest(req: BacktestRequest):
    """Run a backtest on a single ticker using a preset strategy."""
    import time
    start_time = time.time()

    # Validate strategy
    if req.strategy not in PRESET_STRATEGIES:
        raise HTTPException(status_code=400, detail=f"Unknown strategy: {req.strategy}")

    # Fetch data via yfinance
    ticker = req.ticker.strip().upper()
    start_date, end_date = get_date_range(req.period, req.start, req.end)

    try:
        data = yf.download(ticker, start=start_date, end=end_date,
                           auto_adjust=True, progress=False)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Failed to fetch data for {ticker}: {e}")

    if data.empty or len(data) < 30:
        raise HTTPException(status_code=400, detail=f"Insufficient data for {ticker} in the selected period")

    # Normalize columns for engine
    df = data.copy()
    df.columns = [c.lower() if isinstance(c, str) else c[0].lower() for c in df.columns]
    if "adj close" in df.columns:
        df = df.drop(columns=["adj close"])
    for col in ["open", "high", "low", "close", "volume"]:
        if col not in df.columns:
            raise HTTPException(status_code=400, detail=f"Missing {col} column in data")

    # Run backtest
    strat_info = PRESET_STRATEGIES[req.strategy]
    strategy = strat_info["class"]()

    try:
        with _redirect(_io.StringIO()):
            bt = Backtester(strategy, "", preloaded_data=df, silent=True)
            result = bt.run()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Backtest error: {str(e)[:100]}")

    duration_ms = round((time.time() - start_time) * 1000)

    # Build OHLC chart data
    ohlc = [
        {
            "time": int(idx.timestamp()),
            "open": round(float(row["open"]), 2),
            "high": round(float(row["high"]), 2),
            "low": round(float(row["low"]), 2),
            "close": round(float(row["close"]), 2),
        }
        for idx, row in df.iterrows()
    ]

    # Build trade markers
    markers = []
    for t in result.trades:
        is_long = t.direction == OD.LONG
        is_win = t.pnl > 0
        markers.append({
            "time": int(t.entry_time.timestamp()),
            "position": "belowBar" if is_long else "aboveBar",
            "color": "#26a69a" if is_long else "#ef5350",
            "shape": "arrowUp" if is_long else "arrowDown",
            "text": t.entry_id,
        })
        markers.append({
            "time": int(t.exit_time.timestamp()),
            "position": "aboveBar" if is_long else "belowBar",
            "color": "#26a69a" if is_win else "#ef5350",
            "shape": "arrowDown" if is_long else "arrowUp",
            "text": f"${t.pnl:+,.0f}",
        })

    # Build equity curve
    equity = [
        {"time": int(df.index[i].timestamp()), "value": round(float(result.equity_curve[i]), 2)}
        for i in range(min(len(result.equity_curve), len(df)))
    ]

    # B&H equity
    bnh_equity = []
    if result.bnh_equity_curve:
        bnh_equity = [
            {"time": int(df.index[i].timestamp()), "value": round(float(result.bnh_equity_curve[i]), 2)}
            for i in range(min(len(result.bnh_equity_curve), len(df)))
        ]

    # Trades list
    trades = [
        {
            "num": i + 1,
            "dir": "LONG" if t.direction == OD.LONG else "SHORT",
            "entry_time": str(t.entry_time.date()),
            "entry_price": round(t.entry_price, 2),
            "exit_time": str(t.exit_time.date()),
            "exit_price": round(t.exit_price, 2),
            "pnl": round(t.pnl, 2),
            "pnl_pct": round(t.pnl_percent, 2),
            "bars": t.bars_held,
            "reason": t.exit_reason,
        }
        for i, t in enumerate(result.trades)
    ]

    return {
        "ok": True,
        "ticker": ticker,
        "strategy": strat_info["name"],
        "period": f"{start_date} to {end_date}",
        "bars": len(df),
        "duration_ms": duration_ms,
        "metrics": {
            "net_profit": round(result.net_profit, 2),
            "net_profit_pct": round(result.net_profit_percent, 2),
            "total_trades": result.total_trades,
            "winning_trades": result.winning_trades,
            "losing_trades": result.losing_trades,
            "win_rate": round(result.win_rate, 2),
            "profit_factor": round(result.profit_factor, 3),
            "max_drawdown_pct": round(result.max_drawdown_percent, 2),
            "sharpe": round(result.sharpe_ratio, 3),
            "sortino": round(result.sortino_ratio, 3),
            "avg_trade": round(result.avg_trade_pnl, 2),
            "avg_bars": round(result.avg_bars_in_trade, 1),
            "bnh_pct": round(result.bnh_net_profit_percent, 2),
            "alpha": round(result.net_profit_percent - result.bnh_net_profit_percent, 2),
        },
        "chart": {
            "ohlc": ohlc,
            "markers": markers,
            "equity": equity,
            "bnh": bnh_equity,
        },
        "trades": trades,
    }


@app.get("/api/health")
async def health():
    return {"status": "ok"}
