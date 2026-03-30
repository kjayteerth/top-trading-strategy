export interface Strategy {
  id: number;
  slug: string;
  name: string;
  creator: string;
  type: string;
  winRate: string;
  avgGain: string;
  profitFactor: string;
  holdingPeriod: string;
  description: string;
  entry: string;
  exit: string;
  tp: string;
  sl: string;
  difficulty: string;
  pdfUrl: string;
  // Extended content for individual pages
  history: string;
  howItWorks: string;
  whenToUse: string[];
  whenNotToUse: string[];
  whoRecommends: { name: string; context: string }[];
  bestInstruments: { instrument: string; suitability: string }[];
  detailedEntry: string[];
  detailedExit: string[];
  riskManagement: string[];
  commonMistakes: string[];
  faq: { question: string; answer: string }[];
  relatedStrategies: string[]; // slugs
  metaTitle: string;
  metaDescription: string;
  coverImage?: { src: string; alt: string };
}

export const strategies: Strategy[] = [
  {
    id: 1,
    slug: "rsi-2-mean-reversion",
    name: "RSI(2) Mean Reversion",
    creator: "Larry Connors",
    type: "Mean Reversion",
    winRate: "75-79%",
    avgGain: "0.8-1.2%",
    profitFactor: "2.0+",
    holdingPeriod: "2-5 days",
    description: "Exploits oversold conditions using 2-period RSI to capture mean reversion moves in 2-5 day timeframes.",
    entry: "RSI(2) < 30 on above-average volume",
    exit: "RSI(2) > 50 or after 5 days",
    tp: "1.5-2% above entry",
    sl: "1% below entry or entry bar low",
    difficulty: "Beginner",
    pdfUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663485103207/NxFsFSYcfGPjjxF4bhZWr7/rsi2_mean_reversion_guide_a311281f.pdf",
    history: "The RSI(2) Mean Reversion strategy was developed and popularized by Larry Connors and Cesar Alvarez in their groundbreaking 2008 book 'Short Term Trading Strategies That Work.' Connors, a veteran trader and founder of TradingMarkets.com, discovered that using a 2-period RSI (instead of the traditional 14-period RSI created by J. Welles Wilder in 1978) provided far more actionable short-term trading signals. Through extensive quantitative research spanning decades of market data, Connors demonstrated that stocks with extremely low RSI(2) readings consistently outperformed over the following 1-5 trading days. The strategy is rooted in the academic concept of mean reversion — the tendency for prices to return to their average after extreme moves — which has been documented in financial literature since the 1980s by researchers like DeBondt and Thaler.",
    howItWorks: "The RSI(2) Mean Reversion strategy uses a 2-period Relative Strength Index to identify extremely oversold conditions in stocks and ETFs. When the RSI(2) drops below a threshold (typically 5-30), it signals that the security has experienced an unusually sharp short-term decline and is statistically likely to bounce back. The strategy buys at the close when the RSI(2) is extremely low and exits when the RSI(2) recovers above 50-70, or after a maximum holding period of 5 days. The genius of the 2-period setting is that it responds to price changes much faster than the standard 14-period RSI, making it ideal for capturing short-term mean reversion moves. The strategy works best when applied to liquid stocks trading above their 200-day moving average, ensuring you're buying dips in overall uptrends rather than catching falling knives in downtrends.",
    whenToUse: [
      "When the broad market is in an uptrend (above 200-day SMA)",
      "On large-cap, liquid stocks and ETFs with tight bid-ask spreads",
      "During normal market conditions with typical volatility",
      "When you can hold positions for 2-5 trading days",
      "In mean-reverting market regimes (most common regime for equities)"
    ],
    whenNotToUse: [
      "During strong bear markets or market crashes — mean reversion breaks down",
      "On penny stocks, illiquid securities, or stocks with wide spreads",
      "In strongly trending markets where momentum dominates",
      "When you cannot monitor positions daily",
      "During major news events or earnings announcements that can override technical signals",
      "On cryptocurrencies or highly speculative assets where mean reversion is less reliable"
    ],
    whoRecommends: [
      { name: "Larry Connors", context: "Creator of the strategy; founder of TradingMarkets.com and Connors Research" },
      { name: "Cesar Alvarez", context: "Co-developer; quantitative researcher who backtested the strategy extensively" },
      { name: "Andreas Clenow", context: "Hedge fund manager who discusses mean reversion strategies in 'Stocks on the Move'" },
      { name: "Kevin Davey", context: "World Cup Trading Champion who advocates for quantified mean reversion approaches" }
    ],
    bestInstruments: [
      { instrument: "S&P 500 ETFs (SPY, IVV)", suitability: "Excellent — the original backtest was done on S&P 500 components" },
      { instrument: "Large-cap US stocks", suitability: "Excellent — liquid and mean-reverting" },
      { instrument: "Nasdaq 100 ETFs (QQQ)", suitability: "Very good — high liquidity, mean-reverting tendencies" },
      { instrument: "Sector ETFs (XLF, XLK, XLE)", suitability: "Good — diversified, liquid, and responsive to RSI signals" },
      { instrument: "Small-cap stocks", suitability: "Moderate — more volatile, wider spreads reduce effectiveness" },
      { instrument: "Forex pairs", suitability: "Limited — mean reversion less consistent in currency markets" },
      { instrument: "Cryptocurrencies", suitability: "Poor — too volatile, trend-driven, and mean reversion is unreliable" }
    ],
    detailedEntry: [
      "Confirm the stock is trading above its 200-day simple moving average (ensures uptrend context)",
      "Wait for RSI(2) to close below 10 (aggressive) or below 30 (conservative)",
      "Verify that today's volume is at least equal to the 20-day average volume",
      "Enter at market close or with a limit order at the closing price",
      "Position size: Risk no more than 1-2% of total account per trade",
      "Optional filter: Ensure the 5-day RSI is also below 30 for confirmation"
    ],
    detailedExit: [
      "Primary exit: Close position when RSI(2) rises above 50 (conservative) or above 70 (aggressive)",
      "Time-based exit: Close after 5 trading days regardless of RSI reading",
      "Stop loss: Exit if price closes below the entry day's low or 1% below entry price",
      "Trailing stop: Move stop to breakeven after 1% gain",
      "Scale out option: Sell half at RSI(2) > 50, remainder at RSI(2) > 70"
    ],
    riskManagement: [
      "Never risk more than 1-2% of total portfolio on a single RSI(2) trade",
      "Limit total open positions to 5-6 simultaneous trades maximum",
      "Use the 200-day SMA filter religiously — it dramatically improves win rate",
      "Reduce position sizes during high VIX environments (VIX > 30)",
      "Keep a daily trading journal tracking all RSI(2) entries and exits",
      "Set a maximum drawdown limit of 10% — stop trading if breached and reassess"
    ],
    commonMistakes: [
      "Ignoring the 200-day SMA filter and buying dips in downtrends",
      "Using RSI(14) instead of RSI(2) — the standard RSI is too slow for this strategy",
      "Holding positions beyond the 5-day maximum, hoping for more upside",
      "Over-leveraging because the high win rate creates false confidence",
      "Trading illiquid stocks where slippage eats into the small average gains",
      "Ignoring overall market conditions — this strategy struggles in bear markets",
      "Not having a predetermined stop loss before entering the trade"
    ],
    faq: [
      {
        question: "What is the difference between RSI(2) and RSI(14) for trading?",
        answer: "RSI(2) uses only the last 2 price bars to calculate the Relative Strength Index, making it extremely sensitive to short-term price changes. RSI(14), the default setting, smooths out over 14 periods and is better for identifying longer-term overbought/oversold conditions. For mean reversion day and swing trading, RSI(2) generates more frequent and more profitable short-term signals."
      },
      {
        question: "Can I use RSI(2) mean reversion for day trading?",
        answer: "While the original RSI(2) strategy was designed for 2-5 day swing trades, some traders adapt it for intraday use on 5-minute or 15-minute charts. However, the backtested results are based on daily charts, and intraday application introduces additional noise and transaction costs that can reduce profitability."
      },
      {
        question: "What win rate can I expect with the RSI(2) strategy?",
        answer: "Backtested results show a 75-79% win rate on S&P 500 stocks when the 200-day SMA filter is applied. Without the SMA filter, win rates drop to around 65-70%. Actual results may vary based on execution quality, market conditions, and the specific stocks traded."
      },
      {
        question: "Does RSI(2) mean reversion work in bear markets?",
        answer: "No — this is one of the most important limitations. Mean reversion strategies struggle in sustained downtrends because what appears 'oversold' can continue falling. The 200-day SMA filter is critical because it keeps you out of bear market trades. During the 2008 financial crisis, unfiltered RSI(2) trades suffered significant losses."
      },
      {
        question: "How much capital do I need to trade the RSI(2) strategy?",
        answer: "For US stocks, you need at least $25,000 to meet pattern day trader requirements if making frequent trades. For swing trading (2-5 day holds), $10,000-$15,000 is a reasonable starting point. For ETF-only strategies (SPY, QQQ), you can start with less since there are no PDT restrictions on ETFs in some brokers."
      }
    ],
    relatedStrategies: ["internal-bar-strength", "bollinger-bands-mean-reversion", "monday-reversal"],
    metaTitle: "RSI(2) Mean Reversion Strategy — 75%+ Win Rate Backtested Trading System",
    metaDescription: "Learn the RSI(2) mean reversion trading strategy by Larry Connors. Backtested over 10+ years with 75-79% win rate. Complete entry/exit rules, Pine Script code, and risk management guide.",
    coverImage: { src: "/images/strategies/rsi-mean-reversion.jpg", alt: "RSI(2) mean reversion trading strategy chart showing oversold RSI readings and price bounces on a dark-themed stock chart" }
  },
  {
    id: 2,
    slug: "volatility-contraction-pattern",
    name: "Volatility Contraction Pattern (VCP)",
    creator: "Mark Minervini",
    type: "Trend Following",
    winRate: "65-75%",
    avgGain: "20-35%",
    profitFactor: "2.5+",
    holdingPeriod: "5-30 days",
    description: "2x US Investing Champion strategy that identifies stocks consolidating in progressively tighter ranges within strong uptrends.",
    entry: "Break above consolidation pivot on high volume",
    exit: "Below consolidation low or scale out",
    tp: "15-25% from entry",
    sl: "Below consolidation low",
    difficulty: "Intermediate",
    pdfUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663485103207/NxFsFSYcfGPjjxF4bhZWr7/vcp_strategy_guide_0cdfff3f.pdf",
    history: "The Volatility Contraction Pattern (VCP) was developed by Mark Minervini, a two-time US Investing Championship winner (2021 and other years) who turned $100,000 into over $30 million in six years. Minervini detailed the VCP in his bestselling books 'Trade Like a Stock Market Wizard' (2013) and 'Think & Trade Like a Champion' (2017). The pattern is rooted in the William O'Neil / CANSLIM tradition of growth stock investing, but Minervini refined it with a specific focus on volatility contraction as the key signal that institutional accumulation is occurring. The VCP builds on decades of research by traders like Richard Wyckoff (1930s accumulation theory), Nicolas Darvas (box theory from the 1960s), and William O'Neil (cup-with-handle patterns). Minervini's contribution was formalizing the concept that each successive contraction in a base should show declining volume and tighter price ranges.",
    howItWorks: "The VCP identifies stocks building constructive bases characterized by a series of price contractions, each with a smaller range and lower volume than the previous one. This pattern indicates that selling pressure (supply) is being absorbed by institutional buyers (demand). A typical VCP has 2-4 contractions: the first might show a 25% pullback, the second 15%, the third 8%, and the fourth just 3-4%. Volume dries up progressively during each contraction. The entry trigger is a breakout above the 'pivot point' — the high of the final contraction — on volume that is at least 50% above average. This volume surge confirms that institutional buyers are aggressively accumulating. The beauty of the VCP is that by the time the breakout occurs, most weak holders have been shaken out, creating a low-risk entry point where the stock can move quickly with minimal overhead resistance.",
    whenToUse: [
      "In bull markets when growth stocks are leading — the strategy thrives when the market is in Stage 2 uptrend",
      "On individual stocks with strong earnings growth (25%+ quarterly EPS growth)",
      "When you have the patience to wait for proper pattern completion (weeks to months)",
      "When the stock has a Relative Strength ranking in the top 10-20% of all stocks",
      "After a stock has already made a significant advance (50-100%+) and is building a new base"
    ],
    whenNotToUse: [
      "In bear markets or correction phases — breakouts fail at much higher rates",
      "On low-volume, illiquid stocks where institutional accumulation signals are unreliable",
      "When the broad market is in distribution (declining advance-decline line)",
      "On stocks with declining earnings or revenue — the fundamental backdrop matters",
      "If you're looking for quick day trades — VCP is a swing/position trading strategy",
      "On ETFs or indexes — VCP is designed for individual growth stocks"
    ],
    whoRecommends: [
      { name: "Mark Minervini", context: "Creator; 2x US Investing Champion, author of 'Trade Like a Stock Market Wizard'" },
      { name: "David Ryan", context: "3x US Investing Champion who uses similar breakout patterns" },
      { name: "William O'Neil", context: "Pioneer of growth stock investing; VCP builds on his CANSLIM methodology" },
      { name: "Gil Morales", context: "Former William O'Neil protégé who teaches pocket pivot and VCP-style patterns" }
    ],
    bestInstruments: [
      { instrument: "US growth stocks (mid/large cap)", suitability: "Excellent — the strategy was designed for these" },
      { instrument: "IPO stocks (6+ months old)", suitability: "Very good — often form VCPs after initial run-up" },
      { instrument: "Tech/biotech leaders", suitability: "Very good — high-growth sectors produce the best VCPs" },
      { instrument: "International growth stocks", suitability: "Good — works on any liquid exchange" },
      { instrument: "ETFs and indexes", suitability: "Poor — designed for individual stock selection" },
      { instrument: "Penny stocks", suitability: "Poor — unreliable patterns, manipulation risk" }
    ],
    detailedEntry: [
      "Screen for stocks with RS rating in top 10-20%, EPS growth 25%+, trading above 200-day SMA",
      "Identify a base pattern with 2-4 contractions of decreasing depth and declining volume",
      "Mark the pivot point — the high of the final (tightest) contraction",
      "Wait for price to break above the pivot point on volume at least 50% above 50-day average",
      "Buy at the breakout price or within 1-2% above the pivot (don't chase extended breakouts)",
      "Position size: Calculate based on the distance from entry to stop loss — risk 0.5-1% of portfolio"
    ],
    detailedExit: [
      "Initial stop loss: 5-7% below the entry price or below the low of the final contraction",
      "Move stop to breakeven after a 5-7% gain from entry",
      "Sell 25-33% at 10-15% profit to lock in gains",
      "Trail remaining position with 10-day or 21-day moving average",
      "Take full profits if stock advances 20-25% in less than 3 weeks (climax move)",
      "Exit immediately if stock breaks back below the pivot on heavy volume (failed breakout)"
    ],
    riskManagement: [
      "Never risk more than 0.5-1% of total portfolio per trade due to higher individual stock risk",
      "Limit exposure to any single sector to 25% of portfolio",
      "Maximum 4-6 open positions at once for focused portfolio management",
      "Cut losses quickly — Minervini's average loss is only 5-6%",
      "Use the 'Power Play' variant (3-5 day consolidation) only in the strongest markets",
      "Always confirm the market is in a confirmed uptrend before initiating new VCP positions"
    ],
    commonMistakes: [
      "Buying premature breakouts before the VCP pattern has fully formed",
      "Ignoring volume — a true VCP breakout requires a significant volume surge",
      "Chasing stocks that have already extended 5-10% beyond the pivot point",
      "Holding through a failed breakout and letting a small loss become a big one",
      "Trading VCPs in bear markets where failure rates skyrocket to 60-70%",
      "Selecting stocks without strong earnings growth — fundamentals drive the biggest winners",
      "Not studying enough chart examples to recognize the pattern reliably"
    ],
    faq: [
      {
        question: "How long does it take for a VCP pattern to form?",
        answer: "A typical VCP takes 3-26 weeks to develop, depending on the stock and market conditions. Most high-quality VCPs complete in 5-12 weeks. Shorter patterns (3-5 weeks) are called 'Power Plays' and only work in very strong bull markets. Longer patterns (6+ months) require extra patience but can produce the biggest moves."
      },
      {
        question: "What is the ideal number of contractions in a VCP?",
        answer: "The ideal VCP has 2-4 contractions. Most commonly, you'll see 3 contractions with progressively tighter ranges (e.g., 25% → 12% → 5%). A VCP with only one contraction usually hasn't sufficiently absorbed supply, while patterns with more than 4 contractions may indicate the stock is losing momentum."
      },
      {
        question: "Can the VCP pattern be automated with Pine Script?",
        answer: "Partially. You can code alerts for volume surges near pivot points and stocks in a Trend Template (above key moving averages), but the visual pattern recognition aspect of VCP is difficult to fully automate. Most successful VCP traders use a combination of screeners for initial candidates and manual chart review for final selection."
      },
      {
        question: "What is Mark Minervini's Trend Template?",
        answer: "The Trend Template is Minervini's set of criteria that a stock must meet before being considered for a VCP trade: price above 150-day and 200-day moving averages, 200-day MA trending up for at least 1 month, 50-day MA above 150-day and 200-day MAs, price at least 25% above 52-week low, and price within 25% of 52-week high. Only about 5-10% of stocks pass this filter at any given time."
      }
    ],
    relatedStrategies: ["trend-following-200-day-sma", "gap-and-go"],
    metaTitle: "VCP Trading Strategy by Mark Minervini — Volatility Contraction Pattern Guide",
    metaDescription: "Master the Volatility Contraction Pattern (VCP) by Mark Minervini. 65-75% win rate with 20-35% average gains. Complete breakout trading rules, pattern examples, and position sizing guide.",
    coverImage: { src: "/images/strategies/vcp-pattern.jpg", alt: "Volatility Contraction Pattern (VCP) chart showing progressive tightening of price consolidations before a breakout" }
  },
  {
    id: 3,
    slug: "internal-bar-strength",
    name: "Internal Bar Strength (IBS)",
    creator: "Market Technicians",
    type: "Mean Reversion",
    winRate: "60-70%",
    avgGain: "0.4-0.7%",
    profitFactor: "1.8+",
    holdingPeriod: "1-3 days",
    description: "Measures where stock closes within daily range; enters when IBS < 0.20 indicating oversold conditions.",
    entry: "Previous day IBS < 0.20, above-avg volume",
    exit: "Close above previous day close",
    tp: "0.5-1% above entry",
    sl: "Below previous day low",
    difficulty: "Beginner",
    pdfUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663485103207/NxFsFSYcfGPjjxF4bhZWr7/remaining_strategies_guide_e18ff43e.pdf",
    history: "Internal Bar Strength (IBS) is a lesser-known but highly effective indicator that emerged from quantitative trading research in the early 2000s. The concept has roots in market microstructure research — the idea that where a stock closes within its daily high-low range reveals important information about buying and selling pressure. The indicator gained prominence through the work of quantitative trading researchers and was extensively backtested by firms like Quantified Strategies and independent quant traders. Unlike many indicators invented by a single person, IBS evolved from collective market research. The formula is elegantly simple: IBS = (Close - Low) / (High - Low). A reading near 0 means the stock closed at the very bottom of its daily range (extremely weak), while a reading near 1 means it closed at the top (extremely strong). Research shows that low IBS readings are followed by above-average returns the next day, making it a powerful mean reversion signal.",
    howItWorks: "IBS calculates where the closing price falls within the day's high-low range, expressed as a value between 0 and 1. When IBS is below 0.20, it means the stock closed in the bottom 20% of its daily range — a sign of extreme intraday selling pressure. Historical data shows these conditions tend to reverse quickly, with the next 1-3 days producing positive returns at a significantly higher rate than average. The strategy buys at the next day's open when IBS < 0.20 and exits when the stock closes above the previous day's close, or after a maximum of 3 days. IBS works because of short-term mean reversion in equity markets — days of extreme weakness tend to be followed by bounce-back days as bargain hunters and institutional rebalancing algorithms step in.",
    whenToUse: [
      "On broad market ETFs (SPY, QQQ) where mean reversion is strongest",
      "When market volatility is moderate (VIX 15-25 range)",
      "For very short-term trades (1-3 day holding period)",
      "When combined with other oversold indicators like RSI for confirmation",
      "In range-bound or mildly bullish market environments"
    ],
    whenNotToUse: [
      "During market crashes when IBS stays persistently low",
      "On individual stocks with pending earnings or major news catalysts",
      "When VIX is extremely elevated (>40) — mean reversion becomes unreliable",
      "On illiquid securities with wide intraday ranges that distort IBS readings",
      "In strongly trending markets where momentum dominates for weeks"
    ],
    whoRecommends: [
      { name: "Quantified Strategies", context: "Extensive backtesting research documenting IBS effectiveness" },
      { name: "Ernie Chan", context: "Quant trader and author who discusses similar mean reversion indicators in his books" },
      { name: "Larry Connors", context: "References IBS-type indicators as part of his short-term trading research" }
    ],
    bestInstruments: [
      { instrument: "S&P 500 ETFs (SPY)", suitability: "Excellent — most backtested and reliable" },
      { instrument: "Nasdaq 100 ETFs (QQQ)", suitability: "Excellent — strong mean reversion tendencies" },
      { instrument: "Large-cap stocks", suitability: "Good — works well on liquid names" },
      { instrument: "Bond ETFs (TLT, IEF)", suitability: "Good — bonds show mean reversion too" },
      { instrument: "Commodity ETFs", suitability: "Moderate — more trend-following in nature" },
      { instrument: "Penny stocks / micro-caps", suitability: "Poor — IBS unreliable on illiquid names" }
    ],
    detailedEntry: [
      "Calculate IBS for each day: (Close - Low) / (High - Low)",
      "Wait for IBS to close below 0.20 (bottom 20% of daily range)",
      "Optional: Confirm with RSI(2) < 30 or RSI(5) < 35 for higher probability",
      "Buy at the next day's open at market price",
      "Position size: Standard 1-2% risk per trade",
      "Optional: Use IBS < 0.10 for higher conviction trades (less frequent but higher win rate)"
    ],
    detailedExit: [
      "Primary exit: Sell at close when the stock closes above the previous day's close",
      "Time exit: Close position after 3 trading days regardless",
      "Stop loss: Exit if price drops below the entry day low (or the IBS signal day low)",
      "Aggressive exit: Wait for IBS > 0.80 to capture a full reversal"
    ],
    riskManagement: [
      "Keep position sizes small due to the short holding period and small average gains",
      "Risk no more than 1% per trade — the edge comes from consistency over many trades",
      "Avoid stacking multiple IBS trades in correlated positions",
      "Monitor VIX — reduce position sizes when VIX > 30",
      "Track your IBS trades separately to verify the edge is persisting in current market conditions"
    ],
    commonMistakes: [
      "Over-sizing positions because the strategy 'always works' — it has a ~65% win rate, not 100%",
      "Applying IBS to illiquid stocks where the daily range is unreliable",
      "Ignoring the market regime — IBS fails in crash conditions",
      "Not accounting for slippage and commissions which erode the small average gains",
      "Using IBS in isolation without any trend or volatility filter"
    ],
    faq: [
      {
        question: "How is Internal Bar Strength (IBS) calculated?",
        answer: "IBS = (Close - Low) / (High - Low). For example, if a stock has a high of $105, low of $100, and closes at $101, IBS = (101-100)/(105-100) = 0.20. This means the stock closed in the bottom 20% of its daily range, which is an oversold signal."
      },
      {
        question: "Is IBS the same as the stochastic oscillator?",
        answer: "They are conceptually similar — both measure where the close falls within a range. However, the Stochastic Oscillator typically uses a 14-period lookback for the high and low, while IBS only uses the single day's high and low. This makes IBS faster-reacting and more suitable for very short-term (1-3 day) mean reversion trades."
      },
      {
        question: "What is a good IBS threshold for trading?",
        answer: "The most common threshold is IBS < 0.20 for buy signals. More aggressive traders use IBS < 0.10 for higher-probability but less frequent signals. For sell signals (shorting), IBS > 0.80 or > 0.90 can be used, though short-side mean reversion tends to be less profitable."
      }
    ],
    relatedStrategies: ["rsi-2-mean-reversion", "bollinger-bands-mean-reversion", "gap-and-go"],
    metaTitle: "Internal Bar Strength (IBS) Trading Strategy — Quantitative Mean Reversion System",
    metaDescription: "Learn the IBS trading strategy for short-term mean reversion. 60-70% win rate on SPY and large-cap stocks. Complete formula, entry/exit rules, and backtesting results."
  },
  {
    id: 4,
    slug: "gap-and-go",
    name: "Gap and Go",
    creator: "Quantified Strategies",
    type: "Gap Reversal",
    winRate: "~65%",
    avgGain: "0.48%",
    profitFactor: "1.8",
    holdingPeriod: "Intraday",
    description: "Capitalizes on gap-down openings in S&P 500 that reverse intraday when combined with oversold indicators.",
    entry: "Gap down 0.15%, IBS < 0.25, RSI5 < 0.45",
    exit: "Close above previous day close",
    tp: "0.3-0.8% above entry",
    sl: "Below today's low",
    difficulty: "Beginner",
    pdfUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663485103207/NxFsFSYcfGPjjxF4bhZWr7/remaining_strategies_guide_e18ff43e.pdf",
    history: "Gap trading has been a cornerstone of market analysis since the earliest days of technical analysis. Charles Dow noted in the early 1900s that gaps in stock prices carried significant information about supply and demand imbalances. The specific 'Gap and Go' reversal strategy — focusing on gap-down openings that reverse — was refined through quantitative backtesting by firms like Quantified Strategies in the 2010s. The strategy leverages a well-documented market anomaly: gap-down openings in broad market indices and large-cap stocks tend to fill at a much higher rate than would be expected by chance. Research from academic papers on overnight returns and gap-fill rates consistently shows that buying gap-down openings in uptrending markets produces positive expected value. The version presented here combines the gap-down with additional oversold filters (IBS and RSI) to improve the probability of a successful reversal.",
    howItWorks: "The Gap and Go strategy identifies mornings when the S&P 500 (or other liquid instruments) opens significantly below the previous day's close — a 'gap down.' Combined with oversold readings from the previous day (low IBS and low RSI(5)), this creates a high-probability setup for an intraday reversal. The logic is that the overnight selling creates a temporary supply/demand imbalance that is corrected during the regular trading session as institutional buyers recognize value and algorithms detect the mean reversion opportunity. The strategy buys at the open and targets a close above the previous day's close. The small gap threshold (0.15%) ensures we're not trying to catch falling knives during major selloffs, while the oversold filters increase the probability that the gap represents an overcorrection rather than the start of a larger decline.",
    whenToUse: [
      "On S&P 500 ETFs (SPY) and large-cap index ETFs for most reliable gap-fill rates",
      "When the previous day's IBS is below 0.25 (closed near the low of the range)",
      "When RSI(5) is below 45 — confirming short-term weakness that should reverse",
      "During normal volatility periods (VIX 12-25)",
      "In overall bullish or neutral market environments"
    ],
    whenNotToUse: [
      "During gap-downs caused by major negative news (Fed surprise, geopolitical crisis)",
      "When the gap-down is very large (>1%) — these often indicate a regime change, not a mean reversion opportunity",
      "In sustained bear markets where gap-down openings lead to further selling",
      "On individual stocks with company-specific bad news (earnings miss, downgrade)",
      "When VIX is spiking above 35-40 — gap fills become less reliable"
    ],
    whoRecommends: [
      { name: "Quantified Strategies", context: "Extensive backtesting research on gap-down reversals in S&P 500" },
      { name: "Larry Connors", context: "Research on gap trading patterns aligns with his short-term mean reversion work" },
      { name: "Jeff Cooper", context: "Gap trading pioneer who documented many gap reversal patterns" }
    ],
    bestInstruments: [
      { instrument: "SPY (S&P 500 ETF)", suitability: "Excellent — most backtested, highest gap-fill rate" },
      { instrument: "QQQ (Nasdaq 100 ETF)", suitability: "Very good — similar gap-fill dynamics" },
      { instrument: "DIA (Dow Jones ETF)", suitability: "Good — slower moving but reliable" },
      { instrument: "Large-cap stocks", suitability: "Good — works on liquid individual names" },
      { instrument: "Small-cap ETFs (IWM)", suitability: "Moderate — more volatile, less reliable gap fills" },
      { instrument: "Futures (ES, NQ)", suitability: "Good — for experienced traders, offers leverage" }
    ],
    detailedEntry: [
      "Check pre-market: Is the index gapping down at least 0.15% from the previous close?",
      "Check previous day's IBS: Was it below 0.25?",
      "Check RSI(5): Is it below 0.45?",
      "If all three conditions are met, buy at the market open",
      "Position size: 1-2% risk based on the distance from entry to today's expected low",
      "Do NOT use limit orders — execute at market to ensure fills"
    ],
    detailedExit: [
      "Primary target: Close position at end of day if price is above previous day's close (gap filled)",
      "Stop loss: Close position if the stock drops below the morning's first 30-minute low",
      "Alternative: Exit at market close regardless of price (time-based exit)",
      "Aggressive variant: Hold overnight if the position is profitable at the close, targeting further mean reversion"
    ],
    riskManagement: [
      "Limit risk to 1% of portfolio per gap trade",
      "Avoid trading gaps caused by major macro events — check the news before entering",
      "Keep a maximum of one gap trade per day",
      "Track the gap-fill rate over time to ensure the edge persists",
      "Size positions smaller when VIX is elevated (>25)"
    ],
    commonMistakes: [
      "Trading every gap-down without filtering for oversold conditions",
      "Chasing after the gap has already started to fill (buying too late in the morning)",
      "Holding losing gap trades overnight hoping they'll recover the next day",
      "Trading during major news events where gaps indicate genuine repricing",
      "Using too large position sizes on what is a small average-gain strategy"
    ],
    faq: [
      {
        question: "What percentage of gap-downs fill the same day?",
        answer: "On the S&P 500 (SPY), approximately 60-70% of gap-downs of 0.15-0.50% fill by the end of the trading day when the previous day showed oversold conditions (low IBS and RSI). Without oversold filters, the fill rate is closer to 50-55%, which is why the additional indicators are valuable."
      },
      {
        question: "Can I use this strategy on individual stocks?",
        answer: "Yes, but with important caveats. Individual stocks gap down for company-specific reasons (earnings, downgrades, analyst reports) more often than indices. These fundamental-driven gaps are much less likely to fill intraday. Stick to liquid large-cap stocks and avoid stocks with pending news catalysts."
      },
      {
        question: "What is the optimal gap-down size for this strategy?",
        answer: "Research suggests the sweet spot is a 0.15% to 0.50% gap-down. Gaps smaller than 0.15% don't provide enough expected profit to cover transaction costs. Gaps larger than 1% often indicate significant selling pressure that may not reverse intraday."
      }
    ],
    relatedStrategies: ["internal-bar-strength", "rsi-2-mean-reversion", "monday-reversal"],
    metaTitle: "Gap and Go Trading Strategy — Intraday Gap Reversal System for S&P 500",
    metaDescription: "Learn the Gap and Go trading strategy for profiting from gap-down reversals. ~65% win rate on SPY with complete entry rules, IBS and RSI filters, and backtested performance data."
  },
  {
    id: 5,
    slug: "bollinger-bands-mean-reversion",
    name: "Bollinger Bands Mean Reversion",
    creator: "John Bollinger",
    type: "Mean Reversion",
    winRate: "60-70%",
    avgGain: "0.5-1.2%",
    profitFactor: "1.9+",
    holdingPeriod: "1-3 days",
    description: "Exploits extreme price moves outside Bollinger Bands that revert to the mean (20-day SMA).",
    entry: "Price closes back inside bands after touching outside",
    exit: "Close at middle Bollinger Band",
    tp: "At middle band",
    sl: "At opposite band",
    difficulty: "Beginner",
    pdfUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663485103207/NxFsFSYcfGPjjxF4bhZWr7/remaining_strategies_guide_e18ff43e.pdf",
    history: "Bollinger Bands were created by John Bollinger in the early 1980s and formally introduced in his 2001 book 'Bollinger on Bollinger Bands.' Bollinger, a Chartered Financial Analyst (CFA) and Chartered Market Technician (CMT), developed the bands as a way to define relative high and low prices using standard deviation envelopes around a moving average. The concept built on earlier work by Hurst (percentage bands) and Keltner (Keltner Channels). What made Bollinger Bands revolutionary was the use of standard deviation, which causes the bands to automatically widen during volatile periods and narrow during calm periods. The mean reversion trading strategy using Bollinger Bands is one of the most natural applications — when price touches or exceeds the outer bands, it represents a statistically extreme move that is likely to revert to the mean (the middle band). Bollinger himself has always emphasized that the bands are a tool for assessing whether prices are relatively high or low, and that they should be combined with other indicators for confirmation.",
    howItWorks: "The Bollinger Bands Mean Reversion strategy uses the standard Bollinger Bands setup (20-period SMA with 2 standard deviation bands) to identify when prices have moved to statistical extremes. When a stock's price touches or drops below the lower Bollinger Band and then closes back inside the bands, it signals that the extreme selling pressure has exhausted and a bounce toward the middle band (20-day SMA) is probable. The strategy enters long when price closes back inside the lower band and targets the middle band for profit. This works because approximately 95% of price action occurs within 2 standard deviations of the mean — excursions beyond this level are statistically unusual and tend to self-correct. The 'close back inside' requirement is critical — it prevents entering while price is still falling (catching a falling knife).",
    whenToUse: [
      "On liquid stocks and ETFs with normal volatility patterns",
      "In range-bound or mildly trending markets where mean reversion is dominant",
      "When Bollinger Bandwidth is at moderate levels (not extremely narrow or wide)",
      "For short-term trades (1-5 days) targeting the middle band",
      "When combined with volume confirmation and RSI divergence"
    ],
    whenNotToUse: [
      "During strong trending moves — in powerful trends, price can 'ride the band' for weeks",
      "When Bollinger Bands are extremely narrow (Bollinger Squeeze) — a breakout, not mean reversion, is coming",
      "During earnings season on individual stocks — fundamental surprises override technical signals",
      "In crash environments where prices keep hitting the lower band without reverting",
      "On very illiquid securities where bands are distorted by thin trading"
    ],
    whoRecommends: [
      { name: "John Bollinger", context: "Creator of Bollinger Bands; CFA and CMT who has refined the tool over 40 years" },
      { name: "Alexander Elder", context: "Trader and author who features Bollinger Bands in 'Trading for a Living'" },
      { name: "Kathy Lien", context: "Currency strategist who applies Bollinger Band mean reversion in forex" },
      { name: "Steve Nison", context: "Candlestick expert who combines Bollinger Bands with candlestick patterns for confirmation" }
    ],
    bestInstruments: [
      { instrument: "Large-cap stocks (AAPL, MSFT, etc.)", suitability: "Excellent — normal distributions, mean-reverting" },
      { instrument: "Index ETFs (SPY, QQQ)", suitability: "Excellent — smooth, well-behaved band patterns" },
      { instrument: "Forex major pairs (EUR/USD, GBP/USD)", suitability: "Very good — bands work well on currency pairs" },
      { instrument: "Bond ETFs (TLT)", suitability: "Good — bonds tend to mean-revert" },
      { instrument: "Commodity ETFs (GLD, SLV)", suitability: "Moderate — can trend strongly, reducing mean reversion reliability" },
      { instrument: "Penny stocks", suitability: "Poor — erratic price action, unreliable bands" }
    ],
    detailedEntry: [
      "Set up Bollinger Bands with standard settings: 20-period SMA, 2 standard deviations",
      "Wait for price to close at or below the lower Bollinger Band",
      "Do NOT enter immediately — wait for price to close back inside the bands the next day",
      "This 'close back inside' confirmation shows selling pressure is exhausting",
      "Buy at the close on the day price re-enters the bands, or at next day's open",
      "Optional confirmation: RSI(14) below 30 or bullish candlestick pattern (hammer, engulfing)"
    ],
    detailedExit: [
      "Primary target: Close position when price reaches the middle Bollinger Band (20-day SMA)",
      "Time exit: Close after 5 days if the middle band has not been reached",
      "Stop loss: Below the recent swing low or below the lower band",
      "Aggressive target: Hold for the upper band if momentum is strong (rare but high-profit)",
      "Partial exit: Sell half at the middle band, trail the rest with the middle band as a trailing stop"
    ],
    riskManagement: [
      "Risk 1-2% per trade with stop below the recent low",
      "Avoid trading Bollinger Band signals during Bollinger Squeeze (bandwidth at 6-month low)",
      "Reduce position size when overall market VIX is elevated",
      "Don't stack multiple mean reversion trades in correlated instruments",
      "Keep a trade journal specifically tracking band touches and outcomes"
    ],
    commonMistakes: [
      "Buying as price touches the lower band without waiting for the 'close back inside' confirmation",
      "Fading strong trends — in powerful moves, price can ride the band for weeks",
      "Using non-standard settings (different periods or standard deviations) without backtesting",
      "Ignoring volume — a band touch on high volume may indicate a breakdown, not mean reversion",
      "Setting targets beyond the middle band — the middle band is the realistic mean reversion target"
    ],
    faq: [
      {
        question: "What are the best Bollinger Bands settings for mean reversion?",
        answer: "The standard settings (20-period SMA, 2 standard deviations) are the most backtested and reliable for mean reversion trading. Some traders use 2.5 standard deviations for fewer but higher-probability signals. The 20-period lookback aligns with approximately one trading month, making it a natural cycle for mean reversion."
      },
      {
        question: "How do I know if the market is mean-reverting or trending?",
        answer: "Check the Bollinger Bandwidth (the distance between upper and lower bands divided by the middle band). When bandwidth is expanding, the market is trending and mean reversion strategies are less effective. When bandwidth is stable or contracting, the market is range-bound and mean reversion is more profitable. Also, ADX below 25 generally indicates a non-trending market."
      },
      {
        question: "Can I use Bollinger Bands for shorting overbought stocks?",
        answer: "Yes — the strategy works in reverse for short trades. When price closes above the upper band and then closes back inside, you can short targeting the middle band. However, research shows that the long side (buying oversold) is more profitable than the short side due to the long-term upward bias of stock markets."
      }
    ],
    relatedStrategies: ["rsi-2-mean-reversion", "internal-bar-strength", "monday-reversal"],
    metaTitle: "Bollinger Bands Mean Reversion Strategy — Complete Trading Guide",
    metaDescription: "Master the Bollinger Bands mean reversion trading strategy. 60-70% win rate with detailed entry/exit rules, optimal settings, and backtested results across stocks, ETFs, and forex.",
    coverImage: { src: "/images/strategies/bollinger-bands.jpg", alt: "Bollinger Bands indicator on a stock chart showing upper and lower bands with mean reversion buy signals at the lower band" }
  },
  {
    id: 6,
    slug: "monday-reversal",
    name: "Monday Reversal",
    creator: "Quantified Strategies",
    type: "Weekly Pattern",
    winRate: "58-65%",
    avgGain: "0.81%",
    profitFactor: "2.1",
    holdingPeriod: "1-5 days",
    description: "Exploits Monday weakness that typically reverses higher by close; backtested across decades of data.",
    entry: "Monday open weakness, RSI5 < 40",
    exit: "After 5 days or technical signal",
    tp: "1-1.5% above entry",
    sl: "Below Monday low",
    difficulty: "Beginner",
    pdfUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663485103207/NxFsFSYcfGPjjxF4bhZWr7/remaining_strategies_guide_e18ff43e.pdf",
    history: "The Monday Reversal strategy is based on the well-documented 'day-of-the-week effect' in financial markets, first identified by Frank Cross in 1973 and later confirmed by researchers Kenneth French (1980) and Gibbons & Hess (1981). Their research showed that Monday returns in the stock market are systematically lower than other days of the week — a phenomenon also known as the 'Monday effect' or 'weekend effect.' Various explanations have been proposed: negative news accumulation over weekends, institutional portfolio rebalancing, retail investor selling after weekend reflection, and options expiration dynamics. The quantitative trading community, particularly Quantified Strategies, formalized this anomaly into a tradeable strategy by combining Monday weakness with oversold RSI filters to identify the highest-probability reversal setups. Despite the efficient market hypothesis suggesting such anomalies should be arbitraged away, the Monday effect has persisted across multiple decades and international markets.",
    howItWorks: "The Monday Reversal strategy buys S&P 500 stocks or ETFs on Monday when the market opens weak (below Friday's close) and the short-term RSI(5) is showing oversold conditions (below 40). The logic is that the combination of two bearish factors — the inherent Monday weakness AND an oversold RSI — creates an overcorrection that reverses over the following 1-5 days. The strategy holds for up to 5 trading days (by Friday close) and exits if the position reaches the profit target or stop loss before that. The persistent profitability of this strategy suggests that the Monday effect is driven by behavioral biases and institutional money flows that are slow to change.",
    whenToUse: [
      "Every Monday when the market opens below Friday's close",
      "When RSI(5) on Friday's close is below 40 (confirming short-term weakness)",
      "In neutral to bullish market environments (broad market above 200-day SMA)",
      "When you can hold positions for 1-5 trading days",
      "As a systematic, rules-based weekly trade"
    ],
    whenNotToUse: [
      "Mondays following major negative news events (rate hikes, geopolitical crises)",
      "When the market is in a confirmed bear market (below 200-day SMA)",
      "Holiday-shortened weeks where Monday dynamics are distorted",
      "When RSI(5) is not showing oversold conditions (above 40)",
      "In markets experiencing a liquidity crisis or extreme fear (VIX > 40)"
    ],
    whoRecommends: [
      { name: "Quantified Strategies", context: "Primary researcher and backtester of the Monday Reversal in modern markets" },
      { name: "Frank Cross", context: "Original academic researcher who identified the Monday effect (1973)" },
      { name: "Kenneth French", context: "Nobel Prize-worthy researcher who confirmed day-of-week effects in stock returns" }
    ],
    bestInstruments: [
      { instrument: "SPY (S&P 500 ETF)", suitability: "Excellent — most backtested instrument for this strategy" },
      { instrument: "QQQ (Nasdaq 100 ETF)", suitability: "Very good — tech-heavy index shows strong Monday reversals" },
      { instrument: "Large-cap US stocks", suitability: "Good — works on liquid individual stocks" },
      { instrument: "International ETFs (EFA, EEM)", suitability: "Moderate — Monday effect exists but weaker internationally" },
      { instrument: "Small-cap ETFs (IWM)", suitability: "Moderate — higher volatility adds risk" },
      { instrument: "Bonds and commodities", suitability: "Limited — day-of-week effects less pronounced outside equities" }
    ],
    detailedEntry: [
      "On Friday close, check RSI(5) — must be below 40 to qualify",
      "On Monday pre-market, check if SPY/QQQ futures indicate a lower open vs Friday close",
      "Buy at Monday's open if both conditions are met",
      "Position size: 1-2% portfolio risk, with stop below Monday's intraday low",
      "Optional: Scale into the position if the Monday morning selloff deepens (buy more at lower prices)"
    ],
    detailedExit: [
      "Exit at Friday's close (5 trading days maximum hold)",
      "Take profits if position gains 1-1.5% before Friday",
      "Stop loss: Exit if price closes below Monday's low",
      "Alternative: Exit when RSI(5) rises above 60 (oversold condition has resolved)"
    ],
    riskManagement: [
      "Risk 1-2% per trade — this is a weekly strategy so position sizes should be moderate",
      "Skip Mondays that follow 3-day weekends (market dynamics are different)",
      "Don't force trades when RSI(5) is not oversold — the filter is critical",
      "Reduce exposure during Q4 (October-December) when Monday effects can be distorted by tax-loss selling",
      "Keep a separate log of Monday trades to track ongoing edge persistence"
    ],
    commonMistakes: [
      "Trading every Monday regardless of RSI conditions — the oversold filter is essential",
      "Holding beyond 5 days hoping for more gains — the edge is specific to the Monday-to-Friday window",
      "Trading the Monday Reversal during market crashes when the strategy fails",
      "Not accounting for holidays and shortened trading weeks",
      "Over-sizing positions because the strategy seems 'easy' or 'automatic'"
    ],
    faq: [
      {
        question: "Why do stocks tend to be weak on Mondays?",
        answer: "Several factors contribute: negative news that accumulates over weekends creates selling pressure at Monday's open; institutional investors make allocation decisions over weekends that often result in Monday selling; retail investors who worry over the weekend tend to sell Monday morning; and options-related dynamics from weekend time decay can pressure prices. These behavioral patterns have persisted for over 50 years across multiple markets."
      },
      {
        question: "Does the Monday effect still work in modern markets?",
        answer: "Yes, though the magnitude has decreased somewhat since the 1970s-1980s when it was first documented. Academic research through the 2020s continues to find statistically significant Monday weakness, particularly when combined with oversold filters like RSI. The strategy remains profitable on a risk-adjusted basis, especially on the S&P 500 and Nasdaq 100."
      },
      {
        question: "Can I automate the Monday Reversal strategy?",
        answer: "Yes — this is one of the easier strategies to automate because the rules are purely mechanical. You can code it in Pine Script for TradingView alerts, or use a broker API (Interactive Brokers, Alpaca) for full automation. The key parameters to code are: Friday RSI(5) < 40, Monday open < Friday close, buy at Monday open, exit at Friday close or upon target/stop."
      }
    ],
    relatedStrategies: ["rsi-2-mean-reversion", "gap-and-go", "overnight-swing-trading"],
    metaTitle: "Monday Reversal Trading Strategy — Weekly Seasonal Pattern with 58-65% Win Rate",
    metaDescription: "Learn the Monday Reversal trading strategy exploiting the documented Monday effect. Backtested weekly pattern with 0.81% average gain. Complete rules, RSI filters, and automation guide."
  },
  {
    id: 7,
    slug: "overnight-swing-trading",
    name: "Overnight Swing Trading",
    creator: "Quantified Strategies",
    type: "Overnight Trading",
    winRate: "55-60%",
    avgGain: "0.14%",
    profitFactor: "1.6",
    holdingPeriod: "Overnight",
    description: "Captures overnight momentum and gap patterns in S&P 500 with very low market exposure (8%).",
    entry: "Close near high, above-avg volume",
    exit: "Next day at close",
    tp: "0.5-1% above entry",
    sl: "Below previous day low",
    difficulty: "Beginner",
    pdfUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663485103207/NxFsFSYcfGPjjxF4bhZWr7/remaining_strategies_guide_e18ff43e.pdf",
    history: "Overnight swing trading is based on one of the most fascinating anomalies in financial markets: the 'overnight return premium.' Research by Cliff Asness and others has shown that a significant portion of stock market returns occur during the overnight session (from market close to next market open) rather than during regular trading hours. Studies by Kelly and Clark (2011) and Lou, Polk, and Skouras (2019) found that nearly all of the S&P 500's long-term gains have occurred overnight, while intraday returns have been approximately flat or even slightly negative on average. This strategy, refined by Quantified Strategies through extensive backtesting, captures this overnight premium by buying at the close and selling at the next day's close. The extremely low market exposure (only ~8% time in market) means the strategy generates returns while being exposed to market risk for only a fraction of the time, creating an exceptional risk-adjusted return profile.",
    howItWorks: "The Overnight Swing Trading strategy buys at the close of the trading day when specific conditions are met: the stock (usually SPY or S&P 500 components) is closing near its intraday high and volume is above average. These conditions indicate buying momentum heading into the close, which tends to carry over into positive overnight returns as international markets trade, after-hours activity occurs, and pre-market buying develops. The position is held overnight and sold at the next day's close. The average gain of 0.14% per trade may seem small, but compounded over hundreds of qualifying trades per year, the strategy generates meaningful returns. More importantly, because you're only in the market overnight (approximately 16 out of every 24 hours, but only on selected nights), your capital is free for other strategies during regular trading hours.",
    whenToUse: [
      "When the stock is closing in the upper 25% of its daily range (closing near the high)",
      "When volume is above the 20-day average (institutional participation)",
      "In bull or neutral markets where overnight gaps tend to be positive",
      "As a complement to intraday strategies — your capital works during the day AND night",
      "When you want minimal market exposure time with reasonable returns"
    ],
    whenNotToUse: [
      "Before major economic announcements (FOMC, CPI, jobs report) that could cause overnight gaps in either direction",
      "During periods of extreme overnight volatility or geopolitical tension",
      "When the stock is closing near its daily low (bearish closing action)",
      "In confirmed bear markets where overnight gaps tend to be negative",
      "On stocks with earnings announcements after the close"
    ],
    whoRecommends: [
      { name: "Quantified Strategies", context: "Primary backtester of overnight return capture strategies" },
      { name: "Cliff Asness", context: "AQR Capital founder who documented the overnight return premium" },
      { name: "Cooper, Cliff, and Gulen", context: "Academic researchers who studied overnight versus intraday returns" }
    ],
    bestInstruments: [
      { instrument: "SPY (S&P 500 ETF)", suitability: "Excellent — deepest liquidity, strongest overnight premium" },
      { instrument: "QQQ (Nasdaq 100 ETF)", suitability: "Very good — significant overnight premium" },
      { instrument: "Large-cap stocks", suitability: "Good — works on liquid individual names" },
      { instrument: "Index futures (ES, NQ)", suitability: "Good — natural overnight instruments, but margin requirements apply" },
      { instrument: "International ETFs", suitability: "Moderate — overnight dynamics differ by market" },
      { instrument: "Small-cap stocks", suitability: "Poor — wider spreads erode the small average gain" }
    ],
    detailedEntry: [
      "Near market close (3:50-3:59 PM ET), calculate today's IBS: (Close - Low) / (High - Low)",
      "If IBS > 0.75 (closing in the top 25% of the range), the setup qualifies",
      "Verify today's volume exceeds the 20-day average volume",
      "Buy at market close (3:59 PM ET) or use a MOC (Market On Close) order",
      "Position size: 2-3% of portfolio per trade (larger than usual because of the short holding period)",
      "Optional: Only trade when the broad market (SPY) is above its 50-day SMA"
    ],
    detailedExit: [
      "Sell at the next trading day's close using a MOC order",
      "If the stock gaps down significantly at the open (>1%), consider exiting immediately to limit losses",
      "Stop loss: Set a hard stop at 1.5-2% below entry (in case of overnight disaster)",
      "No profit target — hold to the close regardless of gains"
    ],
    riskManagement: [
      "Overnight positions carry gap risk — always use a stop loss (even if it's wide)",
      "Avoid overnight positions before known binary events (earnings, FDA decisions, FOMC)",
      "Diversify overnight positions across multiple uncorrelated instruments",
      "Keep total overnight exposure to 10-15% of portfolio maximum",
      "Monitor international markets during the overnight session for early warning signs"
    ],
    commonMistakes: [
      "Holding overnight before earnings announcements or major economic data releases",
      "Ignoring the IBS/closing-strength filter and buying every day at the close",
      "Not using a stop loss — overnight gaps can be significant in rare events",
      "Over-allocating to overnight positions, concentrating gap risk",
      "Expecting large gains — the edge is small per trade but consistent over many trades"
    ],
    faq: [
      {
        question: "Why do stocks tend to go up overnight?",
        answer: "Several explanations exist: institutional investors who benchmark to the close tend to buy at the end of the day; overnight news flow is generally positive (companies time good news for after-hours); international buying from Asian and European markets can push US futures higher; and risk-averse investors demand a premium for holding overnight when they can't actively manage their positions."
      },
      {
        question: "How much of the stock market's return comes from overnight moves?",
        answer: "Research shows that approximately 100% of the S&P 500's long-term returns have occurred during overnight sessions (close-to-open), while intraday returns (open-to-close) have been approximately zero or slightly negative on average. This is sometimes called the 'overnight return anomaly' and has been documented across multiple decades and international markets."
      },
      {
        question: "What happens if there's bad news overnight?",
        answer: "This is the primary risk of the strategy. Occasionally, significant overnight events (geopolitical crises, surprise Fed actions, earnings misses) cause large gap-downs at the open. The stop loss protects against catastrophic losses, and the diversification across multiple positions reduces the impact of any single event. Over time, the positive overnight premium more than compensates for occasional overnight losses."
      }
    ],
    relatedStrategies: ["monday-reversal", "gap-and-go", "internal-bar-strength"],
    metaTitle: "Overnight Swing Trading Strategy — Capture the Overnight Return Premium",
    metaDescription: "Learn the overnight swing trading strategy that exploits the documented overnight return anomaly. 55-60% win rate with only 8% market exposure. Complete rules and risk management guide."
  },
  {
    id: 8,
    slug: "trend-following-200-day-sma",
    name: "Trend Following (200-day SMA)",
    creator: "Paul Tudor Jones / Meb Faber",
    type: "Trend Following",
    winRate: "45-50%",
    avgGain: "8-12%",
    profitFactor: "2.0+",
    holdingPeriod: "5-30 days",
    description: "Simple but powerful trend-following strategy; buy above 200-day SMA, sell below it. Works best in bull markets.",
    entry: "Price breaks above 200-day SMA on volume",
    exit: "Close below 200-day SMA",
    tp: "Let winners run with trailing stop",
    sl: "Below 200-day SMA",
    difficulty: "Beginner",
    pdfUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663485103207/NxFsFSYcfGPjjxF4bhZWr7/remaining_strategies_guide_e18ff43e.pdf",
    history: "The 200-day Simple Moving Average is arguably the most widely followed technical indicator in financial markets. Its origins trace back to the earliest days of technical analysis — Charles Dow used moving averages in the late 1800s, and the 200-day period gained prominence through the work of William Gordon in the 1960s and later by market technicians throughout the 1970s and 1980s. Paul Tudor Jones, the legendary hedge fund manager who predicted and profited from the 1987 crash, famously stated that the 200-day moving average is his 'desert island indicator.' Meb Faber, CIO of Cambria Investment Management, published influential research in his 2007 paper 'A Quantitative Approach to Tactical Asset Allocation' showing that a simple strategy of being invested when price is above the 10-month (approximately 200-day) moving average and in cash when below dramatically improved risk-adjusted returns and reduced maximum drawdowns. The 200-day SMA trend-following strategy has survived every major market crash and continues to be used by institutional and retail traders worldwide.",
    howItWorks: "The 200-day SMA Trend Following strategy is beautifully simple: be long (invested) when the price is above the 200-day Simple Moving Average, and be flat (in cash) or short when below it. The 200-day SMA represents approximately 10 months of trading activity and serves as a critical dividing line between bullish and bearish market regimes. When price is above this line, the long-term trend is up, and being long captures the bulk of bull market returns. When price is below, the market is in a potential downtrend, and being in cash protects capital from major bear market drawdowns. The strategy's lower win rate (45-50%) is offset by a favorable risk-reward ratio — losses are cut quickly at the 200-day SMA, while winners are allowed to run during extended bull trends. This asymmetric payoff profile (small losses, large gains) produces a profit factor above 2.0 over time.",
    whenToUse: [
      "As a long-term trend-following filter for any portfolio",
      "For tactical asset allocation — moving between stocks and cash/bonds",
      "On broad market indexes (S&P 500, Nasdaq) for market timing",
      "When you want a simple, rules-based approach that avoids major bear markets",
      "For retirement accounts where reducing drawdowns is a priority"
    ],
    whenNotToUse: [
      "In choppy, range-bound markets where price whipsaws around the 200-day SMA",
      "For intraday or very short-term trading — the 200-day SMA is a long-term indicator",
      "On individual penny stocks or micro-caps where the 200-day SMA is unreliable",
      "When you need frequent trading signals — this strategy may only trigger 2-4 times per year",
      "In markets with strong government intervention that artificially suppress volatility"
    ],
    whoRecommends: [
      { name: "Paul Tudor Jones", context: "Legendary hedge fund manager; considers 200-day SMA his most important indicator" },
      { name: "Meb Faber", context: "Published definitive research on 200-day SMA trend following in tactical asset allocation" },
      { name: "Jeremy Siegel", context: "Wharton professor who discusses moving average strategies in 'Stocks for the Long Run'" },
      { name: "Gary Antonacci", context: "Dual momentum pioneer who uses trend following as a key component" }
    ],
    bestInstruments: [
      { instrument: "S&P 500 (SPY, VOO)", suitability: "Excellent — the most backtested application" },
      { instrument: "Total US Stock Market (VTI)", suitability: "Excellent — broad market trend following" },
      { instrument: "Nasdaq 100 (QQQ)", suitability: "Very good — stronger trends, slightly more whipsaws" },
      { instrument: "International Developed (EFA)", suitability: "Good — trend following works globally" },
      { instrument: "Emerging Markets (EEM)", suitability: "Good — helps avoid severe EM bear markets" },
      { instrument: "Bonds (TLT, AGG)", suitability: "Moderate — trends are longer and smoother, fewer signals" },
      { instrument: "Commodities (GLD, DBC)", suitability: "Good — commodity super-cycles follow trends well" }
    ],
    detailedEntry: [
      "Calculate the 200-day Simple Moving Average of the instrument",
      "When price closes above the 200-day SMA, this is a bullish signal",
      "For confirmation, wait for 2-3 consecutive closes above the SMA to avoid false breakouts",
      "Volume should be above average on the breakout day (institutional participation)",
      "Enter with a full position or scale in (50% on breakout, 50% after confirmation)",
      "Alternative: Use the 10-month SMA on monthly closing prices for fewer signals"
    ],
    detailedExit: [
      "Exit when price closes below the 200-day SMA",
      "For reduced whipsaws, require 2-3 consecutive closes below before exiting",
      "Move to cash, short-term bonds, or money market (not inverse ETFs for most investors)",
      "Trailing stop alternative: Use a 10% trailing stop from the highest close while above the 200-day SMA",
      "Re-enter when price crosses back above the 200-day SMA"
    ],
    riskManagement: [
      "This is a position-level strategy — allocate a significant portion of portfolio (50-100%) based on the signal",
      "In whipsaw periods, limit trading frequency to avoid excessive transaction costs",
      "Use the monthly (10-month SMA) version to reduce false signals by about 50%",
      "Combine with other asset classes (bonds, commodities) for a diversified trend-following portfolio",
      "Accept that you will miss the exact top and bottom — trend following catches the middle 60-70% of moves"
    ],
    commonMistakes: [
      "Overriding the signal based on opinions, news, or 'feeling' that the market will reverse",
      "Using the 200-day SMA on individual volatile stocks where it whipsaws excessively",
      "Not being patient — the strategy may signal only 2-4 times per year",
      "Switching to shorter moving averages (50-day) which generate too many false signals",
      "Ignoring the strategy during bull markets because 'stocks always go up'",
      "Not accounting for dividends and total return when evaluating the strategy's performance"
    ],
    faq: [
      {
        question: "What is the 200-day moving average and why is it important?",
        answer: "The 200-day Simple Moving Average is the average closing price of a security over the past 200 trading days (approximately 10 months). It's important because it represents the long-term trend direction and is watched by millions of traders and institutions. When price is above it, the long-term trend is considered bullish; when below, bearish. Major support and resistance often occurs at the 200-day SMA."
      },
      {
        question: "Does the 200-day SMA strategy beat buy-and-hold?",
        answer: "On a risk-adjusted basis, yes. While buy-and-hold may produce slightly higher total returns during extended bull markets, the 200-day SMA strategy dramatically reduces maximum drawdowns (from -50% to -15-20%) and improves the Sharpe ratio. During the 2000-2002 dot-com bust and the 2008 financial crisis, the strategy moved to cash, preserving capital while buy-and-hold investors suffered 40-55% declines."
      },
      {
        question: "How many false signals does the 200-day SMA generate?",
        answer: "In choppy, range-bound markets, the 200-day SMA can generate 4-8 false signals per year (whipsaws). Each false signal typically costs 1-3% in total (exit below + re-entry above). Using a confirmation filter (2-3 consecutive closes) or the monthly SMA reduces false signals by approximately 50%. Despite whipsaws, the strategy's ability to avoid major bear markets more than compensates."
      },
      {
        question: "Should I use SMA or EMA for trend following?",
        answer: "For the classic 200-day trend following strategy, the Simple Moving Average (SMA) is preferred. Research by Meb Faber and others shows minimal difference between SMA and EMA for this application. The SMA is simpler to calculate, more widely followed (which creates self-reinforcing support/resistance), and produces results that are statistically indistinguishable from the EMA over long periods."
      }
    ],
    relatedStrategies: ["volatility-contraction-pattern"],
    metaTitle: "200-Day Moving Average Trading Strategy — Trend Following System That Beats Bear Markets",
    metaDescription: "Learn the 200-day SMA trend following strategy used by Paul Tudor Jones and Meb Faber. Backtested market timing system that reduces drawdowns by 60%+. Complete rules and implementation guide."
  }
];

export const masterPdfUrl = "https://d2xsxph8kpxj0f.cloudfront.net/310519663485103207/NxFsFSYcfGPjjxF4bhZWr7/complete_trading_strategies_master_guide_5ce78db3.pdf";

export const performanceData = [
  { strategy: "RSI(2)", winRate: 77, profitFactor: 2.0, avgGain: 0.95 },
  { strategy: "VCP", winRate: 70, profitFactor: 2.5, avgGain: 27.5 },
  { strategy: "IBS", winRate: 65, profitFactor: 1.8, avgGain: 0.55 },
  { strategy: "Gap & Go", winRate: 65, profitFactor: 1.8, avgGain: 0.48 },
  { strategy: "BB", winRate: 65, profitFactor: 1.9, avgGain: 0.85 },
  { strategy: "Monday", winRate: 61, profitFactor: 2.1, avgGain: 0.81 },
  { strategy: "Overnight", winRate: 57, profitFactor: 1.6, avgGain: 0.14 },
  { strategy: "Trend", winRate: 47, profitFactor: 2.0, avgGain: 10 }
];

export function getStrategyBySlug(slug: string): Strategy | undefined {
  return strategies.find(s => s.slug === slug);
}
