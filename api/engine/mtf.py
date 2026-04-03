"""
Multi-Timeframe (MTF) utilities.

Provides request_security() equivalent for computing indicators on higher timeframes
and mapping them back to the base timeframe, matching TradingView's behavior.

KEY: TradingView resamples intraday data per-session (each trading day starts
bars from the session open). This module does the same for accurate matching.
"""
import pandas as pd
import numpy as np
from typing import Callable, Union
from pathlib import Path


def _detect_sessions(data: pd.DataFrame,
                     gap_threshold_minutes: int = 60) -> list[pd.DataFrame]:
    """
    Split data into trading sessions based on time gaps.
    A new session starts when the gap between consecutive bars exceeds the threshold.
    """
    if len(data) == 0:
        return []

    diffs = pd.Series(data.index).diff()
    threshold = pd.Timedelta(minutes=gap_threshold_minutes)

    # Find session break indices
    breaks = diffs[diffs > threshold].index.tolist()

    sessions = []
    start = 0
    for brk in breaks:
        sessions.append(data.iloc[start:brk])
        start = brk
    sessions.append(data.iloc[start:])

    return [s for s in sessions if len(s) > 0]


def resample_ohlcv(data: pd.DataFrame, tf_minutes: int) -> pd.DataFrame:
    """
    Resample OHLCV data to a higher timeframe, session-aware.

    Matches TradingView behavior: each trading session's bars start from
    the session open time. This prevents bar boundary drift across sessions
    that occurs with continuous resampling.
    """
    sessions = _detect_sessions(data)

    if not sessions:
        return pd.DataFrame()

    rule = f"{tf_minutes}min"
    all_resampled = []

    for session in sessions:
        if len(session) == 0:
            continue
        # Each session resamples with origin at session start
        origin = session.index[0]
        resampled = session.resample(rule, origin=origin).agg({
            "open": "first",
            "high": "max",
            "low": "min",
            "close": "last",
            "volume": "sum",
        }).dropna()
        if len(resampled) > 0:
            all_resampled.append(resampled)

    if not all_resampled:
        return pd.DataFrame()

    return pd.concat(all_resampled)


def request_security_from_file(base_data: pd.DataFrame,
                               htf_path: Union[str, Path],
                               expr_fn: Callable[[pd.DataFrame], pd.Series],
                               lookahead_off: bool = True) -> pd.Series:
    """
    request.security() equivalent using a pre-exported HTF data file.

    This gives the most accurate results because the HTF data has full
    historical warmup matching TradingView exactly.

    Args:
        base_data: Base timeframe DataFrame (e.g., 7-min)
        htf_path: Path to the HTF CSV file exported from TradingView
        expr_fn: Function that takes HTF DataFrame and returns a Series
        lookahead_off: If True (default), use last completed HTF bar value
    """
    from .data_loader import DataLoader
    htf_data = DataLoader.load(htf_path)
    return _map_htf_to_base(base_data, htf_data, expr_fn, lookahead_off)


def request_security(data: pd.DataFrame, tf_minutes: int,
                     expr_fn: Callable[[pd.DataFrame], pd.Series],
                     lookahead_off: bool = True) -> pd.Series:
    """
    request.security() equivalent using session-aware resampled data.
    Matches TradingView's behavior of starting HTF bars from session open.
    """
    htf_data = resample_ohlcv(data, tf_minutes)
    return _map_htf_to_base(data, htf_data, expr_fn, lookahead_off)


def _map_htf_to_base(base_data: pd.DataFrame,
                     htf_data: pd.DataFrame,
                     expr_fn: Callable[[pd.DataFrame], pd.Series],
                     lookahead_off: bool) -> pd.Series:
    """
    Core mapping logic: compute expression on HTF data and map back to base TF.

    TradingView historical bar behavior (empirically verified):
    With lookahead_off on historical data, the HTF bar's confirmed close value
    becomes available on the LAST base bar of that HTF period (when the HTF bar
    closes simultaneously with that base bar). On earlier base bars within the
    same HTF period, the previous completed HTF bar's value is used.

    This "hybrid" approach matches TradingView's behavior where the value
    updates at the moment the HTF bar closes, not one full period later.
    """
    htf_values = expr_fn(htf_data)
    htf_times = htf_data.index.values
    base_times = base_data.index.values
    n_base = len(base_times)

    result = np.full(n_base, np.nan, dtype=float)
    htf_vals_arr = htf_values.values
    n_htf = len(htf_vals_arr)

    # For each base bar, find which HTF bar contains it:
    # htf_times[J] <= base_time < htf_times[J+1]  =>  htf_idx = J
    htf_idx = np.searchsorted(htf_times, base_times, side='right') - 1

    for i in range(n_base):
        j = htf_idx[i]

        # Check if this is the LAST base bar in HTF bar j:
        # The next base bar (if any) falls in a different HTF bar
        if i + 1 < n_base:
            is_last = htf_idx[i + 1] > j
        else:
            is_last = True

        if is_last:
            ci = j      # Current HTF bar just closed — use its confirmed value
        else:
            ci = j - 1  # Previous completed HTF bar

        if 0 <= ci < n_htf and not np.isnan(htf_vals_arr[ci]):
            result[i] = htf_vals_arr[ci]

    return pd.Series(result, index=base_data.index, dtype=float)
