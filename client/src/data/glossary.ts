export interface GlossaryTerm {
  term: string;
  definition: string;
  relatedStrategy?: string; // slug
  category: "indicator" | "strategy" | "risk" | "order" | "analysis" | "market" | "metric";
}

export const glossaryTerms: GlossaryTerm[] = [
  // A
  { term: "Ask Price", definition: "The lowest price a seller is willing to accept for a security. The difference between the ask and bid price is called the spread. Tighter spreads indicate more liquid markets.", category: "market" },
  { term: "ATR (Average True Range)", definition: "A volatility indicator that measures the average range of price movement over a specified period, typically 14 days. ATR is used for position sizing and setting stop losses based on current volatility levels. Higher ATR means more volatile conditions.", category: "indicator" },
  { term: "Automated Trading", definition: "The use of computer programs to execute trades based on pre-defined rules and algorithms. Pine Script on TradingView is a popular platform for automating trading strategies. Also called algorithmic trading or algo trading.", category: "strategy" },
  // B
  { term: "Backtesting", definition: "The process of testing a trading strategy against historical data to evaluate how it would have performed in the past. Effective backtests include realistic commissions, slippage, and out-of-sample validation to avoid curve-fitting.", category: "strategy", relatedStrategy: "rsi-2-mean-reversion" },
  { term: "Bid Price", definition: "The highest price a buyer is willing to pay for a security. Together with the ask price, the bid forms the two-sided quote that determines market pricing.", category: "market" },
  { term: "Bollinger Bands", definition: "A technical analysis tool created by John Bollinger consisting of a middle band (20-period SMA) and two outer bands set at 2 standard deviations above and below. When price touches the outer bands, it may signal overbought or oversold conditions.", category: "indicator", relatedStrategy: "bollinger-bands-mean-reversion" },
  { term: "Breakout", definition: "A price movement through an established level of support or resistance, typically accompanied by increased volume. Breakouts can signal the start of a new trend. The VCP pattern is a breakout strategy.", category: "strategy", relatedStrategy: "volatility-contraction-pattern" },
  { term: "Bull Market", definition: "A market condition characterized by rising prices, typically defined as a 20%+ rise from recent lows. Trend-following strategies tend to perform best in bull markets, while mean reversion strategies work in both bull and range-bound markets.", category: "market" },
  // C
  { term: "CANSLIM", definition: "An investment methodology created by William O'Neil that screens for growth stocks using seven criteria: Current earnings, Annual earnings, New products/highs, Supply and demand, Leader or laggard, Institutional sponsorship, and Market direction.", category: "strategy", relatedStrategy: "volatility-contraction-pattern" },
  { term: "Consolidation", definition: "A period when a stock trades within a defined range, neither making new highs nor new lows. Consolidation often precedes a breakout. The VCP pattern specifically looks for stocks consolidating in progressively tighter ranges.", category: "analysis", relatedStrategy: "volatility-contraction-pattern" },
  { term: "Curve Fitting", definition: "Over-optimizing a trading strategy to perfectly fit historical data, resulting in a system that works in backtesting but fails in live trading. Avoided by using out-of-sample testing and keeping strategy rules simple.", category: "strategy" },
  // D
  { term: "Day Trading", definition: "The practice of buying and selling financial instruments within the same trading day. Day traders close all positions before market close. In the US, the Pattern Day Trader rule requires $25,000 minimum account equity for frequent day trading.", category: "strategy" },
  { term: "Drawdown", definition: "The peak-to-trough decline in account value, expressed as a percentage. Maximum drawdown is a key risk metric — a strategy with a 50% drawdown requires a 100% gain to recover. Most strategies aim for max drawdown under 20%.", category: "risk" },
  // E
  { term: "Edge", definition: "A statistical advantage that a trading strategy has over random entries. Measured by expectancy: (Win Rate x Average Win) - (Loss Rate x Average Loss). A positive edge means the strategy is profitable over many trades.", category: "metric" },
  { term: "EMA (Exponential Moving Average)", definition: "A moving average that gives more weight to recent prices, making it more responsive to new information than a Simple Moving Average (SMA). Common periods are 9-day, 21-day, and 50-day EMA.", category: "indicator" },
  { term: "Entry Signal", definition: "The specific condition or set of conditions that must be met before opening a trade. Well-defined entry signals are mechanical and remove emotion from trading decisions.", category: "strategy" },
  { term: "Expectancy", definition: "The average amount you can expect to win (or lose) per trade. Calculated as: (Win% x Average Win) - (Loss% x Average Loss). Positive expectancy means the strategy is profitable over time.", category: "metric" },
  // F-G
  { term: "False Breakout", definition: "When price breaks above resistance or below support but quickly reverses, trapping traders who entered on the breakout. Also called a 'fakeout.' Volume confirmation helps reduce false breakout entries.", category: "analysis" },
  { term: "Gap", definition: "A gap occurs when a stock opens significantly higher or lower than its previous close. Gap-down openings can create mean reversion opportunities, which is the basis of the Gap and Go strategy.", category: "market", relatedStrategy: "gap-and-go" },
  { term: "Gap Fill", definition: "When a stock's price moves back to close the gap between the previous close and the gap opening. On the S&P 500, 60-70% of small gap-downs fill by the end of the trading day.", category: "analysis", relatedStrategy: "gap-and-go" },
  // H-I
  { term: "Holding Period", definition: "The length of time a position is held before being closed. Ranges from minutes (day trading) to months (position trading). Each strategy has an optimal holding period based on the timeframe of its edge.", category: "strategy" },
  { term: "IBS (Internal Bar Strength)", definition: "A measure of where a stock closes within its daily range. Formula: (Close - Low) / (High - Low). Values near 0 indicate closing near the low (bearish), values near 1 indicate closing near the high (bullish). IBS below 0.20 is a buy signal.", category: "indicator", relatedStrategy: "internal-bar-strength" },
  // L
  { term: "Limit Order", definition: "An order to buy or sell at a specific price or better. Buy limit orders execute at the limit price or lower; sell limit orders execute at the limit price or higher. Provides price control but may not be filled.", category: "order" },
  { term: "Liquidity", definition: "The ease with which a security can be bought or sold without significantly affecting its price. High liquidity means tight bid-ask spreads and large daily volume. Most backtested strategies work best on liquid stocks and ETFs.", category: "market" },
  // M
  { term: "MACD", definition: "Moving Average Convergence Divergence — a trend-following momentum indicator showing the relationship between two exponential moving averages (typically 12-day and 26-day EMA). Signal line crossovers indicate potential entry and exit points.", category: "indicator" },
  { term: "Market Order", definition: "An order to buy or sell immediately at the best available price. Guarantees execution but not price. Market orders are subject to slippage, especially in illiquid securities.", category: "order" },
  { term: "Mean Reversion", definition: "The theory that prices tend to return to their average over time. When a stock drops significantly below its mean, it is statistically likely to bounce back. RSI(2), IBS, and Bollinger Bands strategies are all mean reversion approaches.", category: "strategy", relatedStrategy: "rsi-2-mean-reversion" },
  { term: "Monday Effect", definition: "A documented anomaly where stock market returns on Mondays are systematically lower than other days of the week, first identified by Frank Cross in 1973. The Monday Reversal strategy exploits this pattern.", category: "market", relatedStrategy: "monday-reversal" },
  { term: "Moving Average", definition: "A calculation that averages a stock's price over a specific number of periods, smoothing out short-term fluctuations. The 200-day SMA is the most widely followed moving average and serves as a key trend indicator.", category: "indicator", relatedStrategy: "trend-following-200-day-sma" },
  // O
  { term: "Overnight Return", definition: "The return earned from market close to the next market open. Research shows that nearly all of the S&P 500's long-term returns have occurred during overnight sessions, forming the basis of overnight trading strategies.", category: "metric", relatedStrategy: "overnight-swing-trading" },
  { term: "Overbought", definition: "A condition where a security has risen too far, too fast and is likely due for a pullback. RSI above 70 is a common overbought threshold. The opposite of oversold.", category: "analysis" },
  { term: "Oversold", definition: "A condition where a security has declined too far, too fast and is likely due for a bounce. RSI(2) below 10 or IBS below 0.20 are strong oversold signals used in mean reversion strategies.", category: "analysis", relatedStrategy: "rsi-2-mean-reversion" },
  // P
  { term: "Pine Script", definition: "TradingView's proprietary scripting language for creating custom indicators and automated trading strategies. All strategies on this site include Pine Script code templates that can be implemented directly on TradingView.", category: "strategy" },
  { term: "Pivot Point", definition: "In the context of VCP trading, the pivot point is the price level at the top of the final contraction in a base pattern. A breakout above this pivot on high volume triggers the entry signal.", category: "analysis", relatedStrategy: "volatility-contraction-pattern" },
  { term: "Position Sizing", definition: "Determining how many shares or contracts to trade based on account size and the distance from entry to stop loss. The standard formula is: Shares = (Account x Risk%) / (Entry - Stop). Proper sizing ensures no single trade can cause catastrophic losses.", category: "risk" },
  { term: "Profit Factor", definition: "The ratio of gross profits to gross losses. A profit factor above 1.0 means the strategy is profitable overall. Above 1.5 is good; above 2.0 is excellent. Example: if total wins = $10,000 and total losses = $5,000, profit factor = 2.0.", category: "metric" },
  // R
  { term: "R-Multiple", definition: "A trade's profit or loss expressed as a multiple of the initial risk (R). If you risk $100 and make $300, the trade was a 3R winner. Tracking R-multiples normalizes performance across different position sizes.", category: "metric" },
  { term: "Relative Strength", definition: "A stock's price performance compared to the overall market or its peers. Stocks with high relative strength are outperforming the market. Minervini's Trend Template requires stocks in the top 10-20% by relative strength.", category: "indicator", relatedStrategy: "volatility-contraction-pattern" },
  { term: "RSI (Relative Strength Index)", definition: "A momentum oscillator created by J. Welles Wilder that measures the speed and change of price movements on a scale of 0-100. Traditional RSI uses 14 periods; the RSI(2) variant uses just 2 periods for extremely sensitive short-term signals.", category: "indicator", relatedStrategy: "rsi-2-mean-reversion" },
  // S
  { term: "Sharpe Ratio", definition: "A measure of risk-adjusted returns calculated as (Strategy Return - Risk-Free Rate) / Standard Deviation of Returns. A Sharpe ratio above 1.0 is good; above 2.0 is excellent. It helps compare strategies with different risk profiles.", category: "metric" },
  { term: "Slippage", definition: "The difference between the expected price of a trade and the actual executed price. Slippage occurs due to market volatility, low liquidity, or delays in order execution. Realistic backtests account for 0.1-0.2% slippage per trade.", category: "risk" },
  { term: "SMA (Simple Moving Average)", definition: "The arithmetic mean of a security's price over a specified number of periods. The 200-day SMA is used as a trend filter in many strategies — price above it indicates a bullish trend, below it indicates bearish.", category: "indicator", relatedStrategy: "trend-following-200-day-sma" },
  { term: "Standard Deviation", definition: "A statistical measure of volatility that quantifies how much prices deviate from the mean. Bollinger Bands use 2 standard deviations from the 20-day SMA, capturing approximately 95% of normal price action.", category: "indicator", relatedStrategy: "bollinger-bands-mean-reversion" },
  { term: "Stop Loss", definition: "A predetermined price level at which a losing position is automatically closed to limit losses. Stop losses are essential for risk management. Common approaches include fixed percentage stops (e.g., 1% below entry) and ATR-based stops.", category: "risk" },
  { term: "Swing Trading", definition: "A trading style that holds positions for several days to several weeks, capturing 'swings' in price. Swing trading sits between day trading (intraday) and position trading (months). Most strategies on this site are swing trading systems.", category: "strategy" },
  // T
  { term: "Take Profit", definition: "A predetermined price level at which a winning position is closed to lock in gains. Setting take-profit levels before entering a trade removes emotion from the exit decision.", category: "order" },
  { term: "Trailing Stop", definition: "A stop loss that moves in the direction of the trade as price advances, locking in profits while allowing the position to continue if the trend persists. Can be set as a fixed amount, percentage, or based on moving averages.", category: "risk" },
  { term: "Trend Following", definition: "A strategy that seeks to profit by entering positions in the direction of the prevailing market trend. The 200-day SMA strategy is a classic trend-following approach: buy when price is above the 200-day average, sell when below.", category: "strategy", relatedStrategy: "trend-following-200-day-sma" },
  // V
  { term: "VCP (Volatility Contraction Pattern)", definition: "A chart pattern identified by Mark Minervini where a stock's price contractions become progressively tighter (e.g., 25% to 15% to 5%) with declining volume. This pattern indicates institutional accumulation and often precedes powerful breakouts.", category: "strategy", relatedStrategy: "volatility-contraction-pattern" },
  { term: "VIX (Volatility Index)", definition: "The CBOE Volatility Index, often called the 'fear gauge,' measures expected 30-day volatility in the S&P 500. VIX below 15 indicates low volatility; above 25 indicates elevated fear. Many strategies reduce position sizes when VIX is high.", category: "indicator" },
  { term: "Volume", definition: "The number of shares or contracts traded in a security during a given period. Volume confirms price moves — breakouts on high volume are more reliable. Many strategies require above-average volume as an entry filter.", category: "market" },
  // W
  { term: "Whipsaw", definition: "A false signal where a trader enters a position based on a technical signal, only to have the market quickly reverse. Common with moving average crossover strategies in choppy, range-bound markets. The 200-day SMA strategy may generate 4-8 whipsaws per year.", category: "risk", relatedStrategy: "trend-following-200-day-sma" },
  { term: "Win Rate", definition: "The percentage of trades that result in a profit. A 60% win rate means 6 out of 10 trades are winners. Mean reversion strategies typically have higher win rates (60-80%) with smaller gains, while trend-following strategies have lower win rates (40-50%) with larger gains.", category: "metric" },
];

export const glossaryCategories = [
  { key: "all", label: "All Terms" },
  { key: "indicator", label: "Indicators" },
  { key: "strategy", label: "Strategies" },
  { key: "risk", label: "Risk Management" },
  { key: "order", label: "Order Types" },
  { key: "analysis", label: "Analysis" },
  { key: "market", label: "Market Concepts" },
  { key: "metric", label: "Metrics" },
] as const;
