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


@app.get("/api/health")
async def health():
    return {"status": "ok"}
