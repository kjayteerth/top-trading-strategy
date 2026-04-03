import pandas as pd
import numpy as np
import math


class Indicators:
    """
    Technical indicator library mirroring PineScript's ta.* functions.
    All methods are static and operate on pandas Series.
    Returns Series of the same length (NaN-padded at start).
    """

    # ── Moving Averages ──────────────────────────────────────────────

    @staticmethod
    def sma(source: pd.Series, length: int) -> pd.Series:
        return source.rolling(window=length).mean()

    @staticmethod
    def ema(source: pd.Series, length: int) -> pd.Series:
        """EMA matching TradingView: seeded with SMA of first `length` non-NaN values.

        TradingView behavior:
        - Seeded with SMA of first `length` non-NaN values
        - Subsequent: alpha * source + (1-alpha) * prev_ema
        - alpha = 2 / (length + 1)
        - Handles NaN-prefixed sources (e.g., EMA of MACD line)
        """
        alpha = 2.0 / (length + 1)
        vals = source.values.astype(float)
        n = len(vals)
        result = np.full(n, np.nan)

        if n < length:
            return pd.Series(result, index=source.index)

        # Find first `length` non-NaN values for SMA seed
        valid_count = 0
        seed_sum = 0.0
        seed_end = -1
        for i in range(n):
            if not np.isnan(vals[i]):
                seed_sum += vals[i]
                valid_count += 1
                if valid_count == length:
                    seed_end = i
                    break

        if seed_end < 0:
            return pd.Series(result, index=source.index)

        result[seed_end] = seed_sum / length

        # Recursive EMA
        for i in range(seed_end + 1, n):
            if np.isnan(vals[i]):
                result[i] = result[i - 1]
            else:
                result[i] = alpha * vals[i] + (1.0 - alpha) * result[i - 1]

        return pd.Series(result, index=source.index)

    @staticmethod
    def rma(source: pd.Series, length: int) -> pd.Series:
        """Wilder's smoothing (RMA) matching TradingView: seeded with SMA.

        TradingView behavior:
        - Seeded with SMA of first `length` non-NaN values
        - alpha = 1 / length
        """
        alpha = 1.0 / length
        vals = source.values.astype(float)
        n = len(vals)
        result = np.full(n, np.nan)

        # Find first `length` non-NaN values for SMA seed
        valid_count = 0
        seed_sum = 0.0
        seed_end = -1
        for i in range(n):
            if not np.isnan(vals[i]):
                seed_sum += vals[i]
                valid_count += 1
                if valid_count == length:
                    seed_end = i
                    break

        if seed_end < 0:
            return pd.Series(result, index=source.index)

        result[seed_end] = seed_sum / length

        # Recursive RMA
        for i in range(seed_end + 1, n):
            if np.isnan(vals[i]):
                result[i] = result[i - 1]
            else:
                result[i] = alpha * vals[i] + (1.0 - alpha) * result[i - 1]

        return pd.Series(result, index=source.index)

    @staticmethod
    def wma(source: pd.Series, length: int) -> pd.Series:
        weights = np.arange(1, length + 1, dtype=float)
        return source.rolling(window=length).apply(
            lambda x: np.dot(x, weights) / weights.sum(), raw=True
        )

    @staticmethod
    def vwma(source: pd.Series, volume: pd.Series, length: int) -> pd.Series:
        return (source * volume).rolling(window=length).sum() / volume.rolling(window=length).sum()

    # ── Oscillators ──────────────────────────────────────────────────

    @staticmethod
    def rsi(source: pd.Series, length: int = 14) -> pd.Series:
        """RSI using Wilder's smoothing (RMA) to match TradingView exactly."""
        delta = source.diff()
        gain = delta.where(delta > 0, 0.0)
        loss = -delta.where(delta < 0, 0.0)
        avg_gain = Indicators.rma(gain, length)
        avg_loss = Indicators.rma(loss, length)
        rs = avg_gain / avg_loss
        return 100.0 - (100.0 / (1.0 + rs))

    @staticmethod
    def macd(source: pd.Series, fast_length: int = 12,
             slow_length: int = 26, signal_length: int = 9):
        """Returns (macd_line, signal_line, histogram)."""
        fast_ema = Indicators.ema(source, fast_length)
        slow_ema = Indicators.ema(source, slow_length)
        macd_line = fast_ema - slow_ema
        signal_line = Indicators.ema(macd_line, signal_length)
        histogram = macd_line - signal_line
        return macd_line, signal_line, histogram

    @staticmethod
    def stoch(high: pd.Series, low: pd.Series, close: pd.Series,
              length: int = 14) -> pd.Series:
        lowest_low = low.rolling(window=length).min()
        highest_high = high.rolling(window=length).max()
        denom = highest_high - lowest_low
        return 100.0 * (close - lowest_low) / denom.replace(0, np.nan)

    @staticmethod
    def cci(high: pd.Series, low: pd.Series, close: pd.Series,
            length: int = 20) -> pd.Series:
        tp = (high + low + close) / 3.0
        sma_tp = Indicators.sma(tp, length)
        mad = tp.rolling(window=length).apply(
            lambda x: np.abs(x - x.mean()).mean(), raw=True
        )
        return (tp - sma_tp) / (0.015 * mad)

    # ── Volatility ───────────────────────────────────────────────────

    @staticmethod
    def atr(high: pd.Series, low: pd.Series, close: pd.Series,
            length: int = 14) -> pd.Series:
        prev_close = close.shift(1)
        tr = pd.concat([
            high - low,
            (high - prev_close).abs(),
            (low - prev_close).abs()
        ], axis=1).max(axis=1, skipna=False)  # PineScript: math.max returns NaN if ANY arg is NaN
        return Indicators.rma(tr, length)

    @staticmethod
    def true_range(high: pd.Series, low: pd.Series, close: pd.Series) -> pd.Series:
        prev_close = close.shift(1)
        return pd.concat([
            high - low,
            (high - prev_close).abs(),
            (low - prev_close).abs()
        ], axis=1).max(axis=1, skipna=False)  # PineScript: math.max returns NaN if ANY arg is NaN

    @staticmethod
    def bb(source: pd.Series, length: int = 20, mult: float = 2.0):
        """Bollinger Bands. Returns (upper, middle, lower)."""
        middle = Indicators.sma(source, length)
        std = source.rolling(window=length).std()
        upper = middle + mult * std
        lower = middle - mult * std
        return upper, middle, lower

    # ── Gaussian Channel ─────────────────────────────────────────────

    @staticmethod
    def _gaussian_coefficients(length: int, poles: int):
        """Calculate Gaussian filter coefficients for given poles."""
        # Beta and alpha calculation matching PineScript implementation
        beta = (1.0 - math.cos(2.0 * math.pi / length)) / (
            math.pow(math.sqrt(2.0), 2.0 / poles) - 1.0
        )
        alpha = -beta + math.sqrt(beta * beta + 2.0 * beta)
        return alpha

    @staticmethod
    def gaussian_filter(source: pd.Series, length: int, poles: int = 4) -> pd.Series:
        """
        N-pole Gaussian filter matching PineScript implementation.
        Applies recursive EMA-like filter 'poles' times.
        """
        alpha = Indicators._gaussian_coefficients(length, poles)
        result = source.copy().astype(float)
        vals = result.values.copy()
        n = len(vals)

        for _ in range(poles):
            filtered = np.full(n, np.nan)
            # Find first valid index
            first_valid = 0
            for j in range(n):
                if not np.isnan(vals[j]):
                    first_valid = j
                    filtered[j] = vals[j]
                    break
            # Apply recursive filter
            for j in range(first_valid + 1, n):
                if np.isnan(vals[j]):
                    filtered[j] = filtered[j - 1] if j > 0 else np.nan
                else:
                    prev = filtered[j - 1] if not np.isnan(filtered[j - 1]) else vals[j]
                    filtered[j] = alpha * vals[j] + (1.0 - alpha) * prev
            vals = filtered.copy()

        return pd.Series(vals, index=source.index)

    @staticmethod
    def gaussian_channel(high: pd.Series, low: pd.Series, close: pd.Series,
                         length: int = 144, poles: int = 4, mult: float = 1.0):
        """
        Gaussian Channel indicator. Returns (upper, filter_line, lower).
        Filter = Gaussian filter of close.
        Bands = filter +/- mult * Gaussian filter of true range.
        """
        filter_line = Indicators.gaussian_filter(close, length, poles)
        tr = Indicators.true_range(high, low, close)
        filter_tr = Indicators.gaussian_filter(tr, length, poles)
        upper = filter_line + mult * filter_tr
        lower = filter_line - mult * filter_tr
        return upper, filter_line, lower

    # ── Crossover Utilities ──────────────────────────────────────────

    @staticmethod
    def crossover(series_a: pd.Series, series_b) -> pd.Series:
        """True where series_a crosses above series_b."""
        if isinstance(series_b, (int, float)):
            series_b = pd.Series(series_b, index=series_a.index)
        prev_a = series_a.shift(1)
        prev_b = series_b.shift(1)
        return (series_a > series_b) & (prev_a <= prev_b)

    @staticmethod
    def crossunder(series_a: pd.Series, series_b) -> pd.Series:
        """True where series_a crosses below series_b."""
        if isinstance(series_b, (int, float)):
            series_b = pd.Series(series_b, index=series_a.index)
        prev_a = series_a.shift(1)
        prev_b = series_b.shift(1)
        return (series_a < series_b) & (prev_a >= prev_b)

    # ── Highest / Lowest ─────────────────────────────────────────────

    @staticmethod
    def highest(source: pd.Series, length: int) -> pd.Series:
        return source.rolling(window=length).max()

    @staticmethod
    def lowest(source: pd.Series, length: int) -> pd.Series:
        return source.rolling(window=length).min()

    # ── DMI / ADX ─────────────────────────────────────────────────────

    @staticmethod
    def dmi(high: pd.Series, low: pd.Series, close: pd.Series,
            di_length: int = 14, adx_smoothing: int = 14):
        """
        TradingView ta.dmi(di_length, adx_smoothing).
        Returns (plus_di, minus_di, adx).
        """
        up = high.diff()
        down = -low.diff()

        plus_dm = pd.Series(np.where((up > down) & (up > 0), up, 0.0),
                            index=high.index)
        minus_dm = pd.Series(np.where((down > up) & (down > 0), down, 0.0),
                             index=high.index)

        # First bar is NaN because diff() returns NaN
        plus_dm.iloc[0] = np.nan
        minus_dm.iloc[0] = np.nan

        tr = Indicators.true_range(high, low, close)

        tr_smooth = Indicators.rma(tr, di_length)
        plus_di = 100.0 * Indicators.rma(plus_dm, di_length) / tr_smooth
        minus_di = 100.0 * Indicators.rma(minus_dm, di_length) / tr_smooth

        # DX and ADX
        di_sum = plus_di + minus_di
        dx = 100.0 * (plus_di - minus_di).abs() / di_sum.replace(0, np.nan)
        adx = Indicators.rma(dx, adx_smoothing)

        return plus_di, minus_di, adx

    # ── Supertrend ───────────────────────────────────────────────────

    @staticmethod
    def supertrend(high: pd.Series, low: pd.Series, close: pd.Series,
                   factor: float = 3.0, atr_period: int = 10):
        """
        TradingView v6 ta.supertrend() implementation.

        Returns (supertrend_line, direction) where:
          direction = -1 means bullish (price above, supertrend = lower band)
          direction =  1 means bearish (price below, supertrend = upper band)

        Ratcheting bands:
          lowerBand ratchets UP (can only increase, resets when close breaks below)
          upperBand ratchets DOWN (can only decrease, resets when close breaks above)
        """
        hl2 = (high + low) / 2.0
        atr_vals = Indicators.atr(high, low, close, atr_period)

        n = len(close)
        upper_band = np.full(n, np.nan)
        lower_band = np.full(n, np.nan)
        direction = np.full(n, np.nan)
        supertrend = np.full(n, np.nan)

        hl2_arr = hl2.values.astype(float)
        atr_arr = atr_vals.values.astype(float)
        close_arr = close.values.astype(float)

        for i in range(n):
            if np.isnan(atr_arr[i]):
                continue

            # Raw bands
            raw_upper = hl2_arr[i] + factor * atr_arr[i]
            raw_lower = hl2_arr[i] - factor * atr_arr[i]

            # Ratcheting
            if i == 0 or np.isnan(lower_band[i - 1]):
                lower_band[i] = raw_lower
                upper_band[i] = raw_upper
            else:
                prev_lower = lower_band[i - 1]
                prev_upper = upper_band[i - 1]
                prev_close = close_arr[i - 1]

                # Lower band ratchets up (never decreases) unless close breaks below
                if raw_lower > prev_lower or prev_close < prev_lower:
                    lower_band[i] = raw_lower
                else:
                    lower_band[i] = prev_lower

                # Upper band ratchets down (never increases) unless close breaks above
                if raw_upper < prev_upper or prev_close > prev_upper:
                    upper_band[i] = raw_upper
                else:
                    upper_band[i] = prev_upper

            # Direction
            if i == 0 or np.isnan(atr_arr[i - 1]) if i > 0 else True:
                # First valid bar: default bullish
                direction[i] = -1
            else:
                prev_st = supertrend[i - 1]
                prev_upper = upper_band[i - 1]
                if np.isnan(prev_st):
                    direction[i] = -1
                elif prev_st == prev_upper:
                    # Was bearish (supertrend was upper band)
                    direction[i] = -1 if close_arr[i] > upper_band[i] else 1
                else:
                    # Was bullish (supertrend was lower band)
                    direction[i] = 1 if close_arr[i] < lower_band[i] else -1

            # Supertrend value
            if direction[i] == -1:
                supertrend[i] = lower_band[i]
            else:
                supertrend[i] = upper_band[i]

        return (pd.Series(supertrend, index=close.index),
                pd.Series(direction, index=close.index))

    # ── Bar counting / change detection ──────────────────────────────

    @staticmethod
    def change(source: pd.Series, length: int = 1) -> pd.Series:
        """PineScript: ta.change(source, length)"""
        return source.diff(length)

    @staticmethod
    def barssince(condition: pd.Series) -> pd.Series:
        """Number of bars since condition was last true."""
        result = pd.Series(np.nan, index=condition.index)
        count = np.nan
        for i in range(len(condition)):
            if condition.iloc[i]:
                count = 0
            elif not np.isnan(count):
                count += 1
            result.iloc[i] = count
        return result

    # ── Pivot points ─────────────────────────────────────────────────

    @staticmethod
    def pivothigh(source: pd.Series, left_bars: int, right_bars: int) -> pd.Series:
        result = pd.Series(np.nan, index=source.index)
        for i in range(left_bars, len(source) - right_bars):
            val = source.iloc[i]
            window = source.iloc[i - left_bars: i + right_bars + 1]
            if val == window.max():
                result.iloc[i + right_bars] = val
        return result

    @staticmethod
    def pivotlow(source: pd.Series, left_bars: int, right_bars: int) -> pd.Series:
        result = pd.Series(np.nan, index=source.index)
        for i in range(left_bars, len(source) - right_bars):
            val = source.iloc[i]
            window = source.iloc[i - left_bars: i + right_bars + 1]
            if val == window.min():
                result.iloc[i + right_bars] = val
        return result

    # ── VWAP ────────────────────────────────────────────────────────

    @staticmethod
    def vwap(high: pd.Series, low: pd.Series, close: pd.Series,
             volume: pd.Series, dates) -> pd.Series:
        """Session-reset VWAP. `dates` is an array of date objects (one per bar)."""
        tp = (high + low + close) / 3.0
        n = len(close)
        result = np.full(n, np.nan)
        rv = rvp = 0.0
        prev_date = None
        tp_arr = tp.values.astype(float)
        vol_arr = volume.values.astype(float)
        close_arr = close.values.astype(float)

        for i in range(n):
            d = dates[i]
            if d != prev_date:
                rv = rvp = 0.0
                prev_date = d
            rv += vol_arr[i]
            rvp += tp_arr[i] * vol_arr[i]
            result[i] = rvp / rv if rv > 0 else close_arr[i]

        return pd.Series(result, index=close.index)

    # ── Slope ───────────────────────────────────────────────────────

    @staticmethod
    def slope(source: pd.Series, length: int) -> pd.Series:
        """Simple slope: (source - source[length bars ago]) / length."""
        return (source - source.shift(length)) / length

    # ── Market Structure (HH/HL/LH/LL) ─────────────────────────────

    @staticmethod
    def market_structure(high: pd.Series, low: pd.Series,
                         pivot_left: int = 5, pivot_right: int = 2):
        """
        Detect bullish (HH + HL) and bearish (LH + LL) market structure.

        Uses pivot highs/lows to identify swing points, then compares
        consecutive pivots to determine structure.

        Returns (bullish_structure, bearish_structure) as boolean Series.
        Bullish: latest swing high > previous swing high AND latest swing low > previous swing low.
        Bearish: latest swing high < previous swing high AND latest swing low < previous swing low.
        """
        ph = Indicators.pivothigh(high, pivot_left, pivot_right)
        pl = Indicators.pivotlow(low, pivot_left, pivot_right)

        n = len(high)
        bullish = np.zeros(n, dtype=bool)
        bearish = np.zeros(n, dtype=bool)

        # Track last two pivot highs and lows
        prev_ph = curr_ph = np.nan
        prev_pl = curr_pl = np.nan

        for i in range(n):
            # Update pivot tracking
            if not np.isnan(ph.iloc[i]):
                prev_ph = curr_ph
                curr_ph = ph.iloc[i]

            if not np.isnan(pl.iloc[i]):
                prev_pl = curr_pl
                curr_pl = pl.iloc[i]

            # Need at least two of each to compare
            if np.isnan(prev_ph) or np.isnan(prev_pl):
                continue

            # Bullish: Higher High + Higher Low
            hh = curr_ph > prev_ph
            hl = curr_pl > prev_pl
            bullish[i] = hh and hl

            # Bearish: Lower High + Lower Low
            lh = curr_ph < prev_ph
            ll = curr_pl < prev_pl
            bearish[i] = lh and ll

        return (pd.Series(bullish, index=high.index),
                pd.Series(bearish, index=high.index))

    # ── Candle Pattern Detection ────────────────────────────────────

    @staticmethod
    def is_bullish_candle(open_s: pd.Series, close: pd.Series) -> pd.Series:
        """Simple bullish candle: close > open."""
        return close > open_s

    @staticmethod
    def is_bearish_candle(open_s: pd.Series, close: pd.Series) -> pd.Series:
        """Simple bearish candle: close < open."""
        return close < open_s

    @staticmethod
    def is_bullish_engulfing(open_s: pd.Series, high: pd.Series,
                              low: pd.Series, close: pd.Series) -> pd.Series:
        """Bullish engulfing: current bullish candle engulfs previous bearish candle."""
        prev_bearish = close.shift(1) < open_s.shift(1)
        curr_bullish = close > open_s
        engulfs_body = (close > open_s.shift(1)) & (open_s < close.shift(1))
        return prev_bearish & curr_bullish & engulfs_body

    @staticmethod
    def is_bearish_engulfing(open_s: pd.Series, high: pd.Series,
                              low: pd.Series, close: pd.Series) -> pd.Series:
        """Bearish engulfing: current bearish candle engulfs previous bullish candle."""
        prev_bullish = close.shift(1) > open_s.shift(1)
        curr_bearish = close < open_s
        engulfs_body = (close < open_s.shift(1)) & (open_s > close.shift(1))
        return prev_bullish & curr_bearish & engulfs_body

    @staticmethod
    def is_hammer(open_s: pd.Series, high: pd.Series,
                   low: pd.Series, close: pd.Series) -> pd.Series:
        """Hammer/pin bar: long lower wick (>2x body), small upper wick."""
        body = (close - open_s).abs()
        upper_wick = high - pd.concat([open_s, close], axis=1).max(axis=1)
        lower_wick = pd.concat([open_s, close], axis=1).min(axis=1) - low
        # Lower wick > 2x body, upper wick < body
        return (lower_wick > 2 * body) & (upper_wick < body) & (body > 0)

    @staticmethod
    def is_shooting_star(open_s: pd.Series, high: pd.Series,
                          low: pd.Series, close: pd.Series) -> pd.Series:
        """Shooting star: long upper wick (>2x body), small lower wick."""
        body = (close - open_s).abs()
        upper_wick = high - pd.concat([open_s, close], axis=1).max(axis=1)
        lower_wick = pd.concat([open_s, close], axis=1).min(axis=1) - low
        return (upper_wick > 2 * body) & (lower_wick < body) & (body > 0)

    @staticmethod
    def is_rejection_long(open_s: pd.Series, high: pd.Series,
                           low: pd.Series, close: pd.Series) -> pd.Series:
        """Any bullish rejection pattern: hammer, bullish engulfing, or strong bullish candle with lower wick."""
        hammer = Indicators.is_hammer(open_s, high, low, close)
        engulfing = Indicators.is_bullish_engulfing(open_s, high, low, close)
        # Strong bullish with decent lower wick (shows buying pressure)
        body = close - open_s
        lower_wick = pd.concat([open_s, close], axis=1).min(axis=1) - low
        strong_bull = (body > 0) & (lower_wick > 0.5 * body)
        return hammer | engulfing | strong_bull

    @staticmethod
    def is_rejection_short(open_s: pd.Series, high: pd.Series,
                            low: pd.Series, close: pd.Series) -> pd.Series:
        """Any bearish rejection pattern: shooting star, bearish engulfing, or strong bearish with upper wick."""
        star = Indicators.is_shooting_star(open_s, high, low, close)
        engulfing = Indicators.is_bearish_engulfing(open_s, high, low, close)
        body = open_s - close
        upper_wick = high - pd.concat([open_s, close], axis=1).max(axis=1)
        strong_bear = (body > 0) & (upper_wick > 0.5 * body)
        return star | engulfing | strong_bear

    # ── Consolidation Range ─────────────────────────────────────────

    @staticmethod
    def consolidation_range(high: pd.Series, low: pd.Series, length: int) -> pd.Series:
        """Range of last `length` bars: highest high - lowest low."""
        return high.rolling(length).max() - low.rolling(length).min()
