export interface ComparisonPage {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  intro: string;
  leftName: string;
  rightName: string;
  rows: { aspect: string; left: string; right: string }[];
  leftPros: string[];
  leftCons: string[];
  rightPros: string[];
  rightCons: string[];
  verdict: string;
  relatedStrategies: string[];
}

export const comparisons: ComparisonPage[] = [
  {
    slug: "rsi-vs-bollinger-bands",
    title: "RSI vs Bollinger Bands: Which Mean Reversion Indicator Is Better?",
    metaTitle: "RSI vs Bollinger Bands — Which Mean Reversion Indicator Wins? (Backtested Comparison)",
    metaDescription: "Compare RSI and Bollinger Bands for mean reversion trading. Side-by-side analysis of win rates, profit factors, and best use cases. Backtested data on US stocks.",
    keywords: "RSI vs Bollinger Bands, best mean reversion indicator, RSI or Bollinger Bands, RSI trading vs Bollinger Bands trading, mean reversion indicator comparison",
    intro: "RSI and Bollinger Bands are two of the most popular mean reversion indicators in trading. Both identify when prices have moved to statistical extremes and are likely to snap back. But they measure different things, generate different signals, and perform differently across market conditions. This comparison uses backtested data from our strategy library to determine which indicator gives traders a better edge.",
    leftName: "RSI (Relative Strength Index)",
    rightName: "Bollinger Bands",
    rows: [
      { aspect: "Creator", left: "J. Welles Wilder (1978)", right: "John Bollinger (1980s)" },
      { aspect: "What It Measures", left: "Momentum — speed and magnitude of price changes", right: "Volatility — how far price is from its moving average relative to standard deviation" },
      { aspect: "Formula", left: "RSI = 100 - (100 / (1 + RS)), where RS = avg gain / avg loss", right: "Upper/Lower = SMA(20) ± 2 × StdDev(20)" },
      { aspect: "Signal Type", left: "Oversold below 30 (or 10 for RSI(2)), overbought above 70", right: "Oversold at lower band, overbought at upper band" },
      { aspect: "Best Period Setting", left: "RSI(2) for short-term mean reversion, RSI(14) for general use", right: "20-period SMA with 2 standard deviations (standard)" },
      { aspect: "Win Rate (Backtested)", left: "75-79% with RSI(2) on S&P 500 stocks", right: "60-70% on large-cap stocks and ETFs" },
      { aspect: "Average Gain", left: "0.8-1.2% per trade", right: "0.5-1.2% per trade" },
      { aspect: "Profit Factor", left: "2.0+", right: "1.9+" },
      { aspect: "Signal Frequency", left: "More frequent — RSI(2) generates signals almost daily in volatile markets", right: "Less frequent — requires touching the outer bands, which is rarer" },
      { aspect: "Adaptability", left: "Fixed thresholds (need manual adjustment for different instruments)", right: "Self-adjusting bands that widen/narrow with volatility" },
      { aspect: "Holding Period", left: "2-5 days typical", right: "1-3 days typical (to middle band)" },
      { aspect: "Best Instruments", left: "S&P 500 stocks, large-cap ETFs (SPY, QQQ)", right: "Any liquid instrument including forex, bonds, and commodities" },
    ],
    leftPros: [
      "Higher backtested win rate (75-79% vs 60-70%)",
      "Simpler to code and implement — single line calculation",
      "RSI(2) is one of the most extensively backtested indicators in existence",
      "Works exceptionally well with the 200-day SMA filter",
      "More frequent signals = more trading opportunities"
    ],
    leftCons: [
      "Fixed thresholds don't adapt to changing volatility",
      "Can generate too many signals in very volatile markets",
      "RSI(14) is too slow for mean reversion — only RSI(2) works well",
      "Doesn't visually show the price range context on the chart"
    ],
    rightPros: [
      "Bands automatically adjust to current volatility — no manual threshold adjustment",
      "Visually intuitive — you can see the 'normal' price range directly on the chart",
      "Works across more asset classes (forex, bonds, commodities) out of the box",
      "The 'Bollinger Squeeze' (narrow bands) can also identify upcoming breakouts",
      "Better for visual/discretionary traders who prefer chart-based signals"
    ],
    rightCons: [
      "Lower backtested win rate compared to RSI(2)",
      "The 'close back inside' entry rule can be confusing for beginners",
      "In strong trends, price can 'ride the band' for weeks without reverting",
      "Standard 20/2 settings may not be optimal for all instruments"
    ],
    verdict: "For pure mean reversion trading on US stocks, RSI(2) has the stronger backtested edge with a significantly higher win rate. However, Bollinger Bands are more versatile across asset classes and adapt automatically to volatility changes. The ideal approach is to use both: RSI(2) as your primary entry signal with Bollinger Bands as visual confirmation. When RSI(2) < 10 AND price is at the lower Bollinger Band, you have an extremely high-probability mean reversion setup.",
    relatedStrategies: ["rsi-2-mean-reversion", "bollinger-bands-mean-reversion", "internal-bar-strength"]
  },
  {
    slug: "day-trading-vs-swing-trading",
    title: "Day Trading vs Swing Trading: Which Style Is Right for You?",
    metaTitle: "Day Trading vs Swing Trading — Complete Comparison Guide (Pros, Cons & Which to Choose)",
    metaDescription: "Compare day trading and swing trading styles. Honest analysis of time commitment, capital requirements, stress levels, and expected returns. Find which approach fits your lifestyle.",
    keywords: "day trading vs swing trading, difference between day trading and swing trading, should I day trade or swing trade, day trading pros cons, swing trading pros cons, best trading style",
    intro: "Day trading and swing trading are the two most popular active trading styles, but they require very different commitments, skills, and mindsets. Day traders close all positions before the market closes each day, while swing traders hold positions for days to weeks. This guide breaks down every aspect to help you choose the right approach for your situation — or decide to combine both.",
    leftName: "Day Trading",
    rightName: "Swing Trading",
    rows: [
      { aspect: "Holding Period", left: "Minutes to hours — all positions closed by market close", right: "2-30 days — positions held overnight and through weekends" },
      { aspect: "Time Commitment", left: "4-8 hours daily during market hours — essentially a full-time job", right: "30-60 minutes daily — can be done alongside a full-time job" },
      { aspect: "Capital Required (US)", left: "$25,000 minimum (Pattern Day Trader rule for stocks)", right: "$5,000-$15,000 is a reasonable starting point" },
      { aspect: "Number of Trades", left: "5-50+ trades per day", right: "2-10 trades per week" },
      { aspect: "Overnight Risk", left: "None — no exposure outside market hours", right: "Present — gap risk from overnight news and events" },
      { aspect: "Transaction Costs", left: "High — commissions and slippage add up with frequent trading", right: "Lower — fewer trades means less total cost" },
      { aspect: "Stress Level", left: "Very high — constant decision-making under time pressure", right: "Moderate — more time to analyze and less urgency per decision" },
      { aspect: "Strategies Used", left: "Gap and Go, scalping, momentum, Level 2 tape reading", right: "RSI(2), VCP, Bollinger Bands, Monday Reversal, 200-SMA" },
      { aspect: "Analysis Style", left: "1-min to 15-min charts, Level 2 data, order flow", right: "Daily charts, weekly patterns, trend analysis" },
      { aspect: "Tax Treatment (US)", left: "Short-term capital gains (ordinary income rate) or mark-to-market", right: "Short-term capital gains (ordinary income rate)" },
      { aspect: "Failure Rate", left: "90%+ lose money (academic research)", right: "Lower failure rate — more forgiving of timing errors" },
      { aspect: "Automation Potential", left: "Partially automatable but requires monitoring", right: "Highly automatable with Pine Script and simple rules" },
    ],
    leftPros: [
      "No overnight risk — sleep without worrying about gap openings",
      "Faster feedback loop — see results within hours, not days",
      "More trading opportunities per day = more potential to compound",
      "Can profit in any market condition (long and short intraday)",
      "No exposure during weekends, holidays, or unexpected events"
    ],
    leftCons: [
      "$25,000 minimum required (PDT rule for US stocks)",
      "Extremely time-intensive — essentially a full-time job",
      "Transaction costs compound rapidly with high trade frequency",
      "90%+ failure rate documented by academic research",
      "Very high stress and emotional toll — burnout is common",
      "Requires expensive tools (Level 2 data, direct access broker)"
    ],
    rightPros: [
      "Compatible with a full-time job — 30-60 minutes daily is sufficient",
      "Lower capital requirements — can start with $5,000-$10,000",
      "Lower transaction costs due to fewer trades",
      "More time to analyze setups — less pressure per decision",
      "Easier to automate with mechanical rules",
      "Higher success rates — more forgiving of minor timing errors",
      "Most of the strategies on this site are swing trading systems"
    ],
    rightCons: [
      "Overnight gap risk — a stock can gap 5-10% against you on bad news",
      "Slower feedback — takes days to weeks to see results",
      "Requires patience to sit through pullbacks and noise",
      "Weekend risk — positions are exposed to two days of potential news",
      "Fewer trading opportunities per week vs day trading"
    ],
    verdict: "For most people, swing trading is the better starting point. It's compatible with a day job, requires less capital, has a higher success rate, and the strategies are easier to learn and automate. The majority of backtested strategies on this site (RSI(2), VCP, Bollinger Bands, Monday Reversal, 200-SMA) are swing trading systems — and they have documented edges over 10+ years. Day trading should only be considered if you have $25,000+ in capital, can commit full-time hours, and have the psychological makeup to handle extremely high stress and a 90%+ failure rate among peers.",
    relatedStrategies: ["rsi-2-mean-reversion", "gap-and-go", "volatility-contraction-pattern", "overnight-swing-trading"]
  },
  {
    slug: "mean-reversion-vs-trend-following",
    title: "Mean Reversion vs Trend Following: Which Strategy Type Wins?",
    metaTitle: "Mean Reversion vs Trend Following — Which Strategy Approach Is More Profitable? (Data)",
    metaDescription: "Compare mean reversion and trend following trading strategies with backtested performance data. Win rates, profit factors, drawdowns, and when each approach works best.",
    keywords: "mean reversion vs trend following, which trading strategy is best, mean reversion or momentum, trading strategy comparison, best trading approach",
    intro: "Mean reversion and trend following are the two fundamental approaches to systematic trading. Mean reversion bets that extreme moves will snap back to average, while trend following rides the direction of the prevailing trend. Using backtested data from our 8-strategy library, we compare the real-world performance of each approach to help you decide which is right for your trading — or whether you should combine both.",
    leftName: "Mean Reversion",
    rightName: "Trend Following",
    rows: [
      { aspect: "Core Principle", left: "Prices return to their mean after extreme moves", right: "Prices in motion tend to stay in motion" },
      { aspect: "Win Rate", left: "High: 60-80% of trades are winners", right: "Low: 35-50% of trades are winners" },
      { aspect: "Average Winner Size", left: "Small: 0.3-1.5% per trade", right: "Large: 8-35% per trade" },
      { aspect: "Average Loser Size", left: "Small: 0.5-1% per trade", right: "Small-moderate: 5-7% per trade" },
      { aspect: "Profit Factor", left: "1.8-2.0 (solid but not exceptional)", right: "2.0-2.5+ (higher due to large winners)" },
      { aspect: "Holding Period", left: "1-5 days (very short-term)", right: "5-30+ days (longer holds)" },
      { aspect: "Max Drawdown", left: "5-10% (relatively shallow)", right: "12-20% (deeper but acceptable)" },
      { aspect: "Annual Return", left: "5-52% depending on strategy and frequency", right: "15-137% depending on market conditions" },
      { aspect: "Best Market Regime", left: "Range-bound, low-to-moderate volatility", right: "Strong trends (bull or bear)" },
      { aspect: "Worst Market Regime", left: "Strong trends (getting in front of a moving train)", right: "Choppy, range-bound (whipsaw losses)" },
      { aspect: "Psychological Comfort", left: "High — frequent small wins feel good", right: "Low — many small losses before a big winner" },
      { aspect: "Strategies (Our Site)", left: "RSI(2), IBS, Bollinger Bands, Gap & Go, Monday Reversal", right: "200-day SMA Trend Following, VCP Breakout" },
    ],
    leftPros: [
      "High win rate (60-80%) is psychologically comforting and easier to stick with",
      "Shorter holding periods = faster capital turnover and compounding",
      "Lower maximum drawdowns — smaller pain during losing streaks",
      "Works in the most common market regime (stocks are range-bound ~70% of the time)",
      "Easier to automate with simple mechanical rules"
    ],
    leftCons: [
      "Small average gains require high frequency to generate meaningful returns",
      "Fails during strong trends and market crashes — can suffer rapid losses",
      "Transaction costs eat into the small per-trade edge",
      "Requires liquid instruments to minimize slippage impact",
      "Not effective for catching the big multi-week or multi-month moves"
    ],
    rightPros: [
      "Captures the biggest moves in the market (20-100%+ winners are possible)",
      "Protects capital during major bear markets (moves to cash when below 200-SMA)",
      "Higher total return potential over long periods",
      "Works well on any liquid instrument (stocks, futures, forex, commodities)",
      "Lower trading frequency = lower transaction costs"
    ],
    rightCons: [
      "Low win rate (35-50%) is psychologically painful — many consecutive losses",
      "Larger drawdowns during whipsaw periods",
      "Requires patience to hold through multi-week positions",
      "Underperforms in range-bound markets which are the most common regime",
      "Harder to stick with because losing streaks can last weeks"
    ],
    verdict: "Neither approach is universally superior — they excel in different market conditions that alternate unpredictably. The data-driven answer is to combine both: allocate 50-60% of your portfolio to mean reversion strategies (RSI(2), IBS, Bollinger Bands) for steady base returns with low drawdowns, and 40-50% to trend following (200-day SMA, VCP) for big-move capture and bear market protection. This combined portfolio performs across all market regimes and provides both psychological comfort (from mean reversion wins) and portfolio growth (from trend following's big winners).",
    relatedStrategies: ["rsi-2-mean-reversion", "trend-following-200-day-sma", "bollinger-bands-mean-reversion", "volatility-contraction-pattern"]
  }
];

export function getComparisonBySlug(slug: string): ComparisonPage | undefined {
  return comparisons.find(c => c.slug === slug);
}
