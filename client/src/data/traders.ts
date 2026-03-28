export interface Trader {
  id: number;
  slug: string;
  name: string;
  initials: string;
  era: string;
  tradingStyle: string;
  philosophy: string;
  achievements: string[];
  keyPrinciples: string[];
  famousQuotes: string[];
  freeResources: { title: string; url: string; type: string }[];
  relatedStrategies: string[]; // strategy slugs
  bio: string;
}

export const traders: Trader[] = [
  {
    id: 1,
    slug: "jesse-livermore",
    name: "Jesse Livermore",
    initials: "JL",
    era: "1877–1940",
    tradingStyle: "Trend Following & Momentum",
    philosophy: "Trade with the trend, cut losses quickly, and let profits run. The market is never wrong — opinions often are.",
    achievements: [
      "Made $100 million (equivalent to ~$1.5 billion today) shorting the 1929 crash",
      "Successfully called and profited from multiple market panics",
      "Pioneered many modern concepts in technical analysis and tape reading",
      "Subject of the classic trading book 'Reminiscences of a Stock Operator' by Edwin Lefevre"
    ],
    keyPrinciples: [
      "Never average down on a losing position",
      "Wait for the market to confirm your thesis before acting",
      "The big money is made in the big swings — be patient",
      "Study the leading stocks to understand the market's direction",
      "Always use stop losses to protect capital"
    ],
    famousQuotes: [
      "There is nothing new on Wall Street. What has happened before will happen again.",
      "The market does not beat them. They beat themselves.",
      "It never was my thinking that made the big money for me. It was always my sitting."
    ],
    freeResources: [
      { title: "Reminiscences of a Stock Operator (Public Domain Excerpts)", url: "https://www.gutenberg.org/", type: "Book" },
      { title: "Jesse Livermore Trading Rules Summary", url: "https://www.investopedia.com/articles/trading/09/jesse-livermore.asp", type: "Article" }
    ],
    relatedStrategies: ["trend-following-200-day-sma", "volatility-contraction-pattern"],
    bio: "Jesse Lauriston Livermore was one of the greatest traders in Wall Street history. Starting as a teenage chalk boy posting stock quotes in a Boston brokerage, he amassed and lost several fortunes through his career. His trading principles — particularly around trend following, position sizing, and emotional discipline — remain foundational to modern trading methodology over 80 years after his death."
  },
  {
    id: 2,
    slug: "paul-tudor-jones",
    name: "Paul Tudor Jones",
    initials: "PTJ",
    era: "1954–Present",
    tradingStyle: "Macro Trend Following & Risk Management",
    philosophy: "Focus on risk management first, profits second. The 200-day moving average is the key to identifying major market trends.",
    achievements: [
      "Predicted and profited massively from the 1987 Black Monday crash",
      "Founded Tudor Investment Corp, managing over $11 billion",
      "Consistent 20%+ annual returns over multiple decades",
      "Pioneer of macro trend following and technical analysis at the institutional level"
    ],
    keyPrinciples: [
      "The most important rule of trading is to play great defense, not great offense",
      "The 200-day moving average is his 'desert island indicator'",
      "Never average losers — cut losses ruthlessly",
      "Don't be a hero. Don't have an ego",
      "Look for asymmetric risk/reward opportunities (5:1 ratio minimum)"
    ],
    famousQuotes: [
      "The secret to being successful from a trading perspective is to have an indefatigable and an undying and unquenchable thirst for information and knowledge.",
      "I believe the very best money is made at the market turns.",
      "Losers average losers."
    ],
    freeResources: [
      { title: "Paul Tudor Jones Market Wizards Interview", url: "https://www.investopedia.com/articles/investing/100515/paul-tudor-jones-trading-strategies-and-investing.asp", type: "Article" },
      { title: "Tudor Jones on Risk Management", url: "https://www.youtube.com/results?search_query=paul+tudor+jones+interview+trading", type: "Video" }
    ],
    relatedStrategies: ["trend-following-200-day-sma"],
    bio: "Paul Tudor Jones II is a legendary macro trader and hedge fund manager who founded Tudor Investment Corp in 1980. He is best known for predicting and massively profiting from the 1987 Black Monday crash. His emphasis on the 200-day moving average as a trend-following tool has influenced generations of traders and forms the basis of one of the strategies featured on this site."
  },
  {
    id: 3,
    slug: "mark-minervini",
    name: "Mark Minervini",
    initials: "MM",
    era: "1960–Present",
    tradingStyle: "Growth Stock Momentum & VCP Patterns",
    philosophy: "Buy high-quality growth stocks breaking out of Volatility Contraction Patterns. Tight risk management with small losses and big winners.",
    achievements: [
      "2x US Investing Championship winner (including 2021 with 334.8% return)",
      "Turned $100,000 into over $30 million in 6 years",
      "Author of bestselling books 'Trade Like a Stock Market Wizard' and 'Think & Trade Like a Champion'",
      "Developed the Volatility Contraction Pattern (VCP) methodology"
    ],
    keyPrinciples: [
      "Use the Trend Template to filter only the strongest stocks",
      "Look for Volatility Contraction Patterns before breakouts",
      "Cut losses at 5-7% maximum — average loss should be 3-5%",
      "Buy at the proper buy point (pivot) with volume confirmation",
      "Focus on stocks with accelerating earnings and revenue growth"
    ],
    famousQuotes: [
      "It's not about being right or wrong, it's about how much you make when you're right and how little you lose when you're wrong.",
      "The best stocks tend to correct the least.",
      "Volatility contraction is the fingerprint of institutional accumulation."
    ],
    freeResources: [
      { title: "Mark Minervini's Official Website & Blog", url: "https://www.minervini.com/", type: "Website" },
      { title: "Minervini Private Access YouTube", url: "https://www.youtube.com/@MarkMinervini", type: "Video" },
      { title: "US Investing Championship Results", url: "https://www.usinvestingchampionship.com/", type: "Website" }
    ],
    relatedStrategies: ["volatility-contraction-pattern", "trend-following-200-day-sma"],
    bio: "Mark Minervini is a two-time US Investing Championship winner known for his specific, repeatable methodology centered around the Volatility Contraction Pattern (VCP). His approach combines William O'Neil's growth stock principles with his own pattern recognition techniques, producing one of the most documented and successful trading systems in modern markets."
  },
  {
    id: 4,
    slug: "linda-raschke",
    name: "Linda Bradford Raschke",
    initials: "LR",
    era: "1959–Present",
    tradingStyle: "Short-Term Swing Trading & Pattern Recognition",
    philosophy: "Markets move in rhythms and cycles. Master a few reliable patterns and trade them with discipline and proper risk management.",
    achievements: [
      "Featured in Jack Schwager's 'New Market Wizards'",
      "Over 30 years of consistent profitability as a full-time trader",
      "Founded LBRGroup, a CTA with documented track record",
      "Mastered multiple timeframes from intraday to swing trading"
    ],
    keyPrinciples: [
      "Trade patterns that repeat — find your edge and exploit it consistently",
      "The first hour of trading often sets the tone for the day",
      "Use multiple timeframes for confirmation",
      "Risk management is more important than entry timing",
      "Stay flexible — adapt to changing market conditions"
    ],
    famousQuotes: [
      "The best traders are like elite athletes — they practice relentlessly.",
      "I don't trade predictions. I trade patterns.",
      "Consistency comes from having a well-defined edge and executing it repeatedly."
    ],
    freeResources: [
      { title: "Linda Raschke Trading Articles", url: "https://lindaraschke.net/", type: "Website" },
      { title: "Raschke Trading Interviews", url: "https://www.youtube.com/results?search_query=linda+raschke+trading+interview", type: "Video" }
    ],
    relatedStrategies: ["rsi-2-mean-reversion", "bollinger-bands-mean-reversion"],
    bio: "Linda Bradford Raschke is one of the most accomplished female traders in history, with over three decades of consistent profitability. Featured in 'New Market Wizards,' she is known for her disciplined approach to short-term pattern trading and her ability to adapt across different market environments. Her work on first-hour patterns and mean reversion setups has influenced many of the strategies featured on this site."
  },
  {
    id: 5,
    slug: "ed-seykota",
    name: "Ed Seykota",
    initials: "ES",
    era: "1946–Present",
    tradingStyle: "Systematic Trend Following",
    philosophy: "Ride trends, cut losses short, manage risk, and follow your system. Trading psychology is as important as the system itself.",
    achievements: [
      "Turned $5,000 into $15,000,000 over 12 years (300,000% return)",
      "Pioneer of computerized trading systems in the 1970s",
      "Featured in Jack Schwager's original 'Market Wizards'",
      "Created the Trading Tribe concept for trader psychology"
    ],
    keyPrinciples: [
      "The trend is your friend until the end when it bends",
      "Cut losses short and let profits ride",
      "Risk no more than you can afford to lose",
      "Follow your system without exception",
      "Win or lose, everybody gets what they want out of the market"
    ],
    famousQuotes: [
      "The elements of good trading are: cutting losses, cutting losses, and cutting losses.",
      "If you want to know everything about the market, go to the beach.",
      "Win or lose, everybody gets what they want out of the market."
    ],
    freeResources: [
      { title: "Ed Seykota's Trading Tribe Website", url: "https://www.seykota.com/", type: "Website" },
      { title: "Seykota Market Wizards Interview Analysis", url: "https://www.investopedia.com/articles/trading/08/ed-seykota.asp", type: "Article" }
    ],
    relatedStrategies: ["trend-following-200-day-sma"],
    bio: "Ed Seykota is widely regarded as one of the fathers of systematic trading. In the 1970s, he was among the first to use computers for backtesting and automated trading. His trend-following approach produced one of the best long-term track records in trading history. Beyond his trading prowess, Seykota has contributed significantly to understanding trading psychology through his Trading Tribe concept."
  },
  {
    id: 6,
    slug: "larry-connors",
    name: "Larry Connors",
    initials: "LC",
    era: "1958–Present",
    tradingStyle: "Quantitative Mean Reversion",
    philosophy: "Use quantified, backtested strategies with clear rules. Mean reversion in the short term is the most reliable edge for retail traders.",
    achievements: [
      "Founder of TradingMarkets.com and Connors Research",
      "Author of multiple bestselling trading books including 'Short Term Trading Strategies That Work'",
      "Developed the RSI(2) strategy and ConnorsRSI indicator",
      "Pioneered quantified, backtested trading strategies for retail traders"
    ],
    keyPrinciples: [
      "Buy short-term weakness in a long-term uptrend (mean reversion)",
      "Use the RSI(2) for the most precise short-term oversold/overbought signals",
      "Every trading rule must be backtestable and quantifiable",
      "The best strategies are simple, mechanical, and remove emotion",
      "Position sizing and risk management determine long-term profitability"
    ],
    famousQuotes: [
      "Stocks that go down tend to go up. Stocks that go up tend to keep going up.",
      "The further a rubber band is stretched, the more it wants to snap back.",
      "Trade what you can prove, not what you believe."
    ],
    freeResources: [
      { title: "TradingMarkets.com Research Archive", url: "https://www.tradingmarkets.com/", type: "Website" },
      { title: "Connors Research Trading Insights", url: "https://www.youtube.com/results?search_query=larry+connors+trading+strategies", type: "Video" }
    ],
    relatedStrategies: ["rsi-2-mean-reversion", "internal-bar-strength", "bollinger-bands-mean-reversion"],
    bio: "Larry Connors is a quantitative trading pioneer who has made backtested, rules-based trading accessible to retail traders. His work on the RSI(2) strategy, ConnorsRSI, and short-term mean reversion has been validated by independent researchers worldwide. His emphasis on quantified proof over gut feeling has shaped how a generation of traders approach the markets."
  },
  {
    id: 7,
    slug: "stan-weinstein",
    name: "Stan Weinstein",
    initials: "SW",
    era: "1941–Present",
    tradingStyle: "Stage Analysis & Long-Term Trend Following",
    philosophy: "Identify which stage of the market cycle a stock is in and trade accordingly. Buy in Stage 2, sell in Stage 3, and never buy in Stage 4.",
    achievements: [
      "Author of the classic 'Secrets for Profiting in Bull and Bear Markets' (1988)",
      "Former editor of The Professional Tape Reader newsletter",
      "Developed the 4-Stage market cycle analysis framework",
      "Called multiple major market tops and bottoms using stage analysis"
    ],
    keyPrinciples: [
      "Every stock moves through four stages: basing, advancing, topping, declining",
      "Only buy stocks in Stage 2 (advancing) — above their 30-week moving average",
      "Use the 30-week moving average as the primary trend filter",
      "Volume confirms stage transitions — breakouts need volume, breakdowns don't",
      "Never fight the market's primary trend"
    ],
    famousQuotes: [
      "Don't buy a stock in Stage 4 no matter how cheap it appears.",
      "The big money is made by being on the right side of the major moves.",
      "Individual stock analysis matters, but the market's overall stage matters more."
    ],
    freeResources: [
      { title: "Stage Analysis Overview", url: "https://www.investopedia.com/terms/s/stageanalysis.asp", type: "Article" },
      { title: "Weinstein Stage Analysis Discussions", url: "https://www.youtube.com/results?search_query=stan+weinstein+stage+analysis", type: "Video" }
    ],
    relatedStrategies: ["trend-following-200-day-sma", "volatility-contraction-pattern"],
    bio: "Stan Weinstein is one of the most influential market analysts in trading history. His 4-Stage cycle analysis, detailed in his 1988 book, provides a powerful framework for understanding where any stock or market is in its lifecycle. His emphasis on the 30-week moving average (similar to the 200-day SMA) as the key trend divider has been a cornerstone of trend-following methodology for nearly four decades."
  },
  {
    id: 8,
    slug: "william-oneil",
    name: "William O'Neil",
    initials: "WO",
    era: "1933–2023",
    tradingStyle: "Growth Stock Investing (CANSLIM)",
    philosophy: "Find the best growth stocks, buy them at the right time (breakout from a proper base), and sell them when they show distribution.",
    achievements: [
      "Founded Investor's Business Daily (IBD) and William O'Neil + Co.",
      "Created the CANSLIM investment methodology",
      "Authored 'How to Make Money in Stocks' — one of the best-selling investment books ever",
      "Youngest person to buy a seat on the NYSE at age 30"
    ],
    keyPrinciples: [
      "CANSLIM: Current earnings, Annual earnings, New products/highs, Supply/demand, Leader, Institutional sponsorship, Market direction",
      "Buy stocks breaking out of proper bases (cup-with-handle, double bottom, flat base)",
      "Cut every loss at 7-8% below the purchase price — no exceptions",
      "The market direction determines 75% of a stock's movement",
      "Study past market winners to recognize future ones"
    ],
    famousQuotes: [
      "What seems too high and risky to the majority generally goes higher, and what seems low and cheap generally goes lower.",
      "The whole secret to winning big in the stock market is not to be right all the time, but to lose the least amount possible when you're wrong.",
      "I make my money from selling too early."
    ],
    freeResources: [
      { title: "Investor's Business Daily (IBD)", url: "https://www.investors.com/", type: "Website" },
      { title: "MarketSmith (O'Neil's Stock Research Tool)", url: "https://marketsmith.investors.com/", type: "Tool" },
      { title: "IBD YouTube Channel", url: "https://www.youtube.com/@InvestorsBusinessDaily", type: "Video" }
    ],
    relatedStrategies: ["volatility-contraction-pattern", "trend-following-200-day-sma"],
    bio: "William O'Neil was one of the greatest stock market investors and entrepreneurs of the 20th century. His CANSLIM methodology, which combines fundamental analysis (earnings growth) with technical analysis (chart patterns), has produced countless successful traders. Mark Minervini's VCP strategy is a direct evolution of O'Neil's base breakout methodology. Through Investor's Business Daily and his books, O'Neil democratized institutional-grade stock analysis for individual investors."
  },
  {
    id: 9,
    slug: "richard-dennis",
    name: "Richard Dennis",
    initials: "RD",
    era: "1949–Present",
    tradingStyle: "Systematic Trend Following & Turtle Trading",
    philosophy: "Trading can be taught through systematic rules. Follow your system, manage risk, and the profits will take care of themselves.",
    achievements: [
      "Turned $1,600 into $200 million trading commodities",
      "Created the famous Turtle Trading experiment — proving trading can be taught",
      "Known as the 'Prince of the Pit' on the Chicago Mercantile Exchange",
      "Pioneered systematic, rule-based trend following in futures markets"
    ],
    keyPrinciples: [
      "Use Donchian Channel breakouts (20-day and 55-day) for trend entry signals",
      "Risk no more than 2% of account on any single trade (the Turtle rule)",
      "Use ATR (Average True Range) for position sizing — volatility-adjusted sizing",
      "Add to winning positions (pyramid) as the trend continues",
      "Follow the system even when it's painful — discipline is everything"
    ],
    famousQuotes: [
      "I always say that you could publish my trading rules in the newspaper and no one would follow them.",
      "The key is consistency and discipline.",
      "Trade with an edge, manage risk, be consistent, and keep it simple."
    ],
    freeResources: [
      { title: "The Complete TurtleTrader Website", url: "https://www.turtletrader.com/", type: "Website" },
      { title: "Original Turtle Trading Rules (Published)", url: "https://www.investopedia.com/articles/trading/08/turtle-trading.asp", type: "Article" }
    ],
    relatedStrategies: ["trend-following-200-day-sma"],
    bio: "Richard Dennis is a legendary commodities trader who made a fortune through systematic trend following. His most famous contribution to trading was the Turtle Trading experiment, where he trained a group of novices to trade using his mechanical rules. The Turtles went on to collectively make over $175 million, proving that trading is a learnable skill. The Turtle Trading rules — using Donchian Channel breakouts with ATR-based position sizing — remain one of the most studied systematic trading approaches in history."
  },
  {
    id: 10,
    slug: "nicolas-darvas",
    name: "Nicolas Darvas",
    initials: "ND",
    era: "1920–1977",
    tradingStyle: "Box Theory / Breakout Trading",
    philosophy: "Stocks move in 'boxes' (ranges). Buy when a stock breaks out of its box to a new high on strong volume.",
    achievements: [
      "Turned $10,000 into $2,000,000 in 18 months while touring the world as a dancer",
      "Author of the classic 'How I Made $2,000,000 in the Stock Market' (1960)",
      "Developed the Darvas Box Theory — a precursor to modern breakout trading",
      "Proved that a non-professional could beat Wall Street with discipline and a system"
    ],
    keyPrinciples: [
      "Stocks trade in 'boxes' — defined ranges with clear tops and bottoms",
      "Buy when price breaks above the top of the current box on high volume",
      "Place stop loss just below the bottom of the box — risk is clearly defined",
      "Focus on stocks making new 52-week highs with increasing volume",
      "Ignore market noise, news, and tips — only the price and volume matter"
    ],
    famousQuotes: [
      "I keep dancing and my stocks keep rising.",
      "I decided to keep my ear to the market and ignore everything else.",
      "I was not interested in why a stock was going up. I was only interested in the fact that it was going up."
    ],
    freeResources: [
      { title: "Darvas Box Theory Explained", url: "https://www.investopedia.com/terms/d/darvasboxtheory.asp", type: "Article" },
      { title: "Nicolas Darvas Trading Method Analysis", url: "https://www.youtube.com/results?search_query=nicolas+darvas+box+theory+trading", type: "Video" }
    ],
    relatedStrategies: ["volatility-contraction-pattern", "trend-following-200-day-sma"],
    bio: "Nicolas Darvas was a world-famous ballroom dancer who became one of the most successful retail stock traders of the 1950s. While touring globally with only access to Barron's weekly newspaper (mailed to him at hotels), he developed his Box Theory — a breakout trading system that predated modern technical analysis tools. His story demonstrates that simple, disciplined systems can produce extraordinary results, and his Darvas Box concept is a direct ancestor of modern breakout patterns like the VCP."
  }
];

export function getTraderBySlug(slug: string): Trader | undefined {
  return traders.find(t => t.slug === slug);
}
