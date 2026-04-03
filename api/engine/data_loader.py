import pandas as pd
from pathlib import Path
from typing import Optional


class DataLoader:
    """Loads OHLCV data from TradingView CSV exports."""

    COLUMN_ALIASES = {
        "time": ["time", "datetime", "date", "timestamp", "Date", "Time"],
        "open": ["open", "Open"],
        "high": ["high", "High"],
        "low": ["low", "Low"],
        "close": ["close", "Close"],
        "volume": ["volume", "Volume", "vol", "Vol"],
    }

    @staticmethod
    def load(filepath: str | Path,
             start_date: Optional[str] = None,
             end_date: Optional[str] = None) -> pd.DataFrame:
        """
        Load a TradingView CSV export and return a clean DataFrame.

        Returns:
            DataFrame with DatetimeIndex named 'time' and columns:
            open, high, low, close, volume (all float64).
        """
        filepath = Path(filepath)
        if not filepath.exists():
            raise FileNotFoundError(f"Data file not found: {filepath}")

        df = pd.read_csv(filepath)
        df = DataLoader._normalize_columns(df)
        df = DataLoader._parse_datetime(df)

        # Ensure numeric types
        for col in ["open", "high", "low", "close", "volume"]:
            df[col] = pd.to_numeric(df[col], errors="coerce")

        # Fill missing volume with 0
        df["volume"] = df["volume"].fillna(0)

        # Sort by time ascending
        df = df.sort_index()

        # Apply date range filter
        if start_date:
            df = df[df.index >= pd.Timestamp(start_date)]
        if end_date:
            df = df[df.index <= pd.Timestamp(end_date)]

        DataLoader._validate(df)
        return df

    @staticmethod
    def _normalize_columns(df: pd.DataFrame) -> pd.DataFrame:
        col_map = {}
        df_cols_lower = {c.strip(): c for c in df.columns}

        for canonical, aliases in DataLoader.COLUMN_ALIASES.items():
            for alias in aliases:
                if alias in df.columns:
                    col_map[alias] = canonical
                    break
                elif alias.lower() in df_cols_lower:
                    col_map[df_cols_lower[alias.lower()]] = canonical
                    break

        df = df.rename(columns=col_map)

        required = {"open", "high", "low", "close"}
        missing = required - set(df.columns)
        if missing:
            raise ValueError(f"Missing required columns: {missing}. "
                             f"Available: {list(df.columns)}")

        if "volume" not in df.columns:
            df["volume"] = 0.0

        return df

    @staticmethod
    def _parse_datetime(df: pd.DataFrame) -> pd.DataFrame:
        if "time" not in df.columns:
            # Try to use the index if it looks like dates
            try:
                df.index = pd.to_datetime(df.index)
                df.index.name = "time"
                return df
            except Exception:
                raise ValueError("No time/datetime column found in data.")

        time_col = df["time"]

        # Check if it's a Unix timestamp (numeric)
        if pd.api.types.is_numeric_dtype(time_col):
            # TradingView exports timestamps in seconds
            sample = time_col.iloc[0]
            if sample > 1e12:
                # Milliseconds
                df["time"] = pd.to_datetime(time_col, unit="ms")
            else:
                # Seconds
                df["time"] = pd.to_datetime(time_col, unit="s")
        else:
            # ISO string or similar
            df["time"] = pd.to_datetime(time_col)

        df = df.set_index("time")
        return df

    @staticmethod
    def _validate(df: pd.DataFrame) -> None:
        if len(df) == 0:
            raise ValueError("Data file is empty after filtering.")

        ohlc_nulls = df[["open", "high", "low", "close"]].isnull().sum().sum()
        if ohlc_nulls > 0:
            null_counts = df[["open", "high", "low", "close"]].isnull().sum()
            raise ValueError(f"OHLC data contains NaN values:\n{null_counts}")
