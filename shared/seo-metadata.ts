/**
 * Route-level SEO metadata used by the Express server to inject into HTML
 * before serving to browsers and crawlers. This ensures Google sees full
 * meta tags on the first crawl pass (no JS execution needed).
 */

export interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
  type: "website" | "article";
  keywords: string;
  robots?: string;
  datePublished?: string;
  dateModified?: string;
  schema?: object[];
}

const SITE_URL = "https://toptradingstrategy.com";
const SITE_NAME = "TopTradingStrategy.com";
const ORG = { "@type": "Organization", name: SITE_NAME };

const strategyMeta: Record<string, { title: string; description: string; keywords: string }> = {
  "rsi-2-mean-reversion": {
    title: "RSI(2) Mean Reversion Strategy — 75%+ Win Rate Backtested Trading System",
    description: "Learn the RSI(2) mean reversion trading strategy by Larry Connors. Backtested over 10+ years with 75-79% win rate. Complete entry/exit rules, Pine Script code, and risk management guide.",
    keywords: "RSI(2) strategy, RSI 2 mean reversion, Larry Connors RSI, backtested mean reversion, short term trading strategies, RSI trading system",
  },
  "volatility-contraction-pattern": {
    title: "VCP Trading Strategy by Mark Minervini — Volatility Contraction Pattern Guide",
    description: "Master the Volatility Contraction Pattern (VCP) by Mark Minervini. 65-75% win rate with 20-35% average gains. Complete breakout trading rules, pattern examples, and position sizing guide.",
    keywords: "VCP pattern, volatility contraction pattern, Mark Minervini strategy, breakout trading, growth stock trading, CANSLIM",
  },
  "internal-bar-strength": {
    title: "Internal Bar Strength (IBS) Trading Strategy — Quantitative Mean Reversion System",
    description: "Learn the IBS trading strategy for short-term mean reversion. 60-70% win rate on SPY and large-cap stocks. Complete formula, entry/exit rules, and backtesting results.",
    keywords: "IBS trading strategy, internal bar strength, quantitative trading, mean reversion indicator, SPY trading strategy",
  },
  "gap-and-go": {
    title: "Gap and Go Trading Strategy — Intraday Gap Reversal System for S&P 500",
    description: "Learn the Gap and Go trading strategy for profiting from gap-down reversals. ~65% win rate on SPY with complete entry rules, IBS and RSI filters, and backtested performance data.",
    keywords: "gap and go strategy, gap trading, gap reversal, intraday trading strategy, S&P 500 day trading, gap fill rate",
  },
  "bollinger-bands-mean-reversion": {
    title: "Bollinger Bands Mean Reversion Strategy — Complete Trading Guide",
    description: "Master the Bollinger Bands mean reversion trading strategy. 60-70% win rate with detailed entry/exit rules, optimal settings, and backtested results across stocks, ETFs, and forex.",
    keywords: "Bollinger Bands strategy, Bollinger Bands mean reversion, John Bollinger, BB trading system, oversold trading strategy",
  },
  "monday-reversal": {
    title: "Monday Reversal Trading Strategy — Weekly Seasonal Pattern with 58-65% Win Rate",
    description: "Learn the Monday Reversal trading strategy exploiting the documented Monday effect. Backtested weekly pattern with 0.81% average gain. Complete rules, RSI filters, and automation guide.",
    keywords: "Monday reversal strategy, Monday effect, day of week effect, weekly trading strategy, seasonal trading pattern",
  },
  "overnight-swing-trading": {
    title: "Overnight Swing Trading Strategy — Capture the Overnight Return Premium",
    description: "Learn the overnight swing trading strategy that exploits the documented overnight return anomaly. 55-60% win rate with only 8% market exposure. Complete rules and risk management guide.",
    keywords: "overnight trading strategy, overnight return premium, swing trading overnight, close to open returns, low exposure trading",
  },
  "trend-following-200-day-sma": {
    title: "200-Day Moving Average Trading Strategy — Trend Following System That Beats Bear Markets",
    description: "Learn the 200-day SMA trend following strategy used by Paul Tudor Jones and Meb Faber. Backtested market timing system that reduces drawdowns by 60%+. Complete rules and implementation guide.",
    keywords: "200 day moving average strategy, trend following, Paul Tudor Jones, Meb Faber, market timing, SMA trading system",
  },
};

export function getRouteMeta(pathname: string): RouteMeta {
  // Home
  if (pathname === "/") {
    return {
      title: "8 Proven Backtested Trading Strategies | TopTradingStrategy",
      description: "8 proven, backtested trading strategies for US stocks. Complete entry/exit rules, Pine Script code, and 10+ years of performance data.",
      canonical: SITE_URL + "/",
      type: "website",
      keywords: "trading strategies, day trading strategies, swing trading strategies, backtested trading strategies, mean reversion trading, trend following, RSI trading strategy, Pine Script, TradingView strategies",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          url: SITE_URL + "/",
          description: "Proven backtested trading strategies for day trading and swing trading US stocks",
        },
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL + "/",
          description: "Your premier source for proven, backtested trading strategies and professional trading education.",
        },
      ],
    };
  }

  // Strategy pages
  const strategyMatch = pathname.match(/^\/strategy\/(.+)$/);
  if (strategyMatch) {
    const slug = strategyMatch[1];
    const meta = strategyMeta[slug];
    if (meta) {
      return {
        title: meta.title,
        description: meta.description,
        canonical: `${SITE_URL}/strategy/${slug}`,
        type: "article",
        keywords: meta.keywords,
        datePublished: "2026-01-01",
        dateModified: "2026-03-01",
        schema: [
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: meta.title,
            description: meta.description,
            author: ORG,
            publisher: ORG,
            datePublished: "2026-01-01",
            dateModified: "2026-03-01",
            mainEntityOfPage: `${SITE_URL}/strategy/${slug}`,
          },
        ],
      };
    }
  }

  // Top Traders
  if (pathname === "/top-traders") {
    return {
      title: "Top Traders of All Time — Trading Philosophies, Strategies & Free Resources",
      description: "Explore profiles of the greatest traders in history including Paul Tudor Jones, Mark Minervini, Jesse Livermore, and Ed Seykota. Learn their trading philosophies and access their free resources.",
      canonical: SITE_URL + "/top-traders",
      type: "article",
      keywords: "top traders, best traders in the world, famous stock traders, trading legends, Paul Tudor Jones, Mark Minervini, Jesse Livermore",
      datePublished: "2026-01-15",
      dateModified: "2026-03-01",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Top Traders of All Time",
          description: "Profiles of the greatest traders in history with their philosophies and free resources.",
          author: ORG,
          publisher: ORG,
          datePublished: "2026-01-15",
          dateModified: "2026-03-01",
          mainEntityOfPage: SITE_URL + "/top-traders",
        },
      ],
    };
  }

  // Strategy vs Setup
  if (pathname === "/trading-strategy-vs-setup") {
    return {
      title: "Trading Strategy vs Trading Setup — Key Differences Every Trader Must Know",
      description: "Understand the critical difference between a trading strategy and a trading setup. Learn how strategies provide the complete system while setups are individual trade opportunities.",
      canonical: SITE_URL + "/trading-strategy-vs-setup",
      type: "article",
      keywords: "trading strategy vs trading setup, difference between strategy and setup, what is a trading strategy, trading system components",
      datePublished: "2026-02-01",
      dateModified: "2026-03-01",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Trading Strategy vs Trading Setup — Key Differences",
          author: ORG,
          publisher: ORG,
          datePublished: "2026-02-01",
          dateModified: "2026-03-01",
          mainEntityOfPage: SITE_URL + "/trading-strategy-vs-setup",
        },
      ],
    };
  }

  // Best Trading Journal
  if (pathname === "/best-trading-journal") {
    return {
      title: "Best Trading Journal 2026 — Free Excel Template Download + Complete Guide",
      description: "Download our free trading journal Excel template and learn how to track your trades effectively. Includes position sizing calculator, performance metrics, and strategy-specific tracking.",
      canonical: SITE_URL + "/best-trading-journal",
      type: "article",
      keywords: "best trading journal, free trading journal template, trading journal Excel, how to keep a trading journal, trade tracking spreadsheet",
      datePublished: "2026-02-10",
      dateModified: "2026-03-01",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Best Trading Journal 2026 — Free Excel Template + Guide",
          author: ORG,
          publisher: ORG,
          datePublished: "2026-02-10",
          dateModified: "2026-03-01",
          mainEntityOfPage: SITE_URL + "/best-trading-journal",
        },
      ],
    };
  }

  // Backtest Results
  if (pathname === "/backtest-results") {
    return {
      title: "Backtest Results — 10+ Years Historical Performance Data for 8 Trading Strategies",
      description: "Comprehensive backtesting results for 8 proven trading strategies. Compare annual returns, win rates, Sharpe ratios, and maximum drawdowns across 10+ years of historical data.",
      canonical: SITE_URL + "/backtest-results",
      type: "article",
      keywords: "backtesting results, trading strategy performance, historical trading data, strategy comparison, backtest annual returns",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Backtest Results — 10+ Years Historical Performance Data",
          author: ORG,
          publisher: ORG,
          mainEntityOfPage: SITE_URL + "/backtest-results",
        },
      ],
    };
  }

  // Glossary
  if (pathname === "/glossary") {
    return {
      title: "Trading Glossary A-Z — 50+ Essential Trading Terms Explained",
      description: "Complete trading glossary with 50+ essential terms every trader needs to know. From RSI and Bollinger Bands to position sizing and profit factor. Clear definitions with strategy examples.",
      canonical: SITE_URL + "/glossary",
      type: "article",
      keywords: "trading glossary, trading terms, what is RSI, what is mean reversion, trading definitions, stock market terms, day trading glossary",
      datePublished: "2026-01-20",
      dateModified: "2026-03-01",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Trading Glossary A-Z — 50+ Essential Trading Terms Explained",
          author: ORG,
          publisher: ORG,
          datePublished: "2026-01-20",
          dateModified: "2026-03-01",
          mainEntityOfPage: SITE_URL + "/glossary",
        },
      ],
    };
  }

  // How to Backtest
  if (pathname === "/how-to-backtest") {
    return {
      title: "How to Backtest a Trading Strategy — Complete Step-by-Step Guide (2026)",
      description: "Learn how to backtest a trading strategy the right way. Step-by-step guide covering data quality, avoiding curve-fitting, realistic assumptions, and evaluating results.",
      canonical: SITE_URL + "/how-to-backtest",
      type: "article",
      keywords: "how to backtest a trading strategy, backtesting guide, trading strategy backtesting, TradingView backtesting, Pine Script backtesting, avoid curve fitting",
      datePublished: "2026-01-25",
      dateModified: "2026-03-01",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "How to Backtest a Trading Strategy — Complete Guide",
          author: ORG,
          publisher: ORG,
          datePublished: "2026-01-25",
          dateModified: "2026-03-01",
          mainEntityOfPage: SITE_URL + "/how-to-backtest",
        },
      ],
    };
  }

  // Strategy Quiz
  if (pathname === "/strategy-quiz") {
    return {
      title: "Which Trading Strategy Is Right for You? — Free Strategy Quiz",
      description: "Take our free 2-minute quiz to find the best trading strategy for your experience level, time commitment, risk tolerance, and capital. Personalized recommendations from 8 backtested strategies.",
      canonical: SITE_URL + "/strategy-quiz",
      type: "website",
      keywords: "which trading strategy is best for me, trading strategy quiz, best strategy for beginners, trading style quiz, find my trading strategy",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Trading Strategy Quiz",
          description: "Free interactive quiz to find the best trading strategy for your profile.",
          url: SITE_URL + "/strategy-quiz",
          applicationCategory: "FinanceApplication",
        },
      ],
    };
  }

  // Pine Script Tutorial
  if (pathname === "/pine-script-tutorial") {
    return {
      title: "Pine Script Tutorial for Beginners — Learn TradingView Scripting (2026 Guide)",
      description: "Complete Pine Script tutorial for beginners. Learn to code trading strategies and indicators on TradingView with real examples.",
      canonical: SITE_URL + "/pine-script-tutorial",
      type: "article",
      keywords: "Pine Script tutorial, TradingView Pine Script, learn Pine Script, Pine Script for beginners, Pine Script strategy",
      datePublished: "2026-02-05",
      dateModified: "2026-03-01",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Pine Script Tutorial for Beginners",
          author: ORG,
          publisher: ORG,
          datePublished: "2026-02-05",
          dateModified: "2026-03-01",
          mainEntityOfPage: SITE_URL + "/pine-script-tutorial",
        },
      ],
    };
  }

  // Comparison pages
  if (pathname.startsWith("/compare/")) {
    const slug = pathname.replace("/compare/", "");
    const titles: Record<string, string> = {
      "rsi-vs-bollinger-bands": "RSI vs Bollinger Bands — Which Mean Reversion Indicator Wins?",
      "day-trading-vs-swing-trading": "Day Trading vs Swing Trading — Complete Comparison Guide",
      "mean-reversion-vs-trend-following": "Mean Reversion vs Trend Following — Which Strategy Wins?",
    };
    return {
      title: titles[slug] || "Trading Strategy Comparison — TopTradingStrategy.com",
      description: "Side-by-side comparison of trading approaches with backtested data, pros and cons, and expert verdict.",
      canonical: SITE_URL + pathname,
      type: "article",
      keywords: slug.replace(/-/g, " ") + ", trading comparison, which strategy is better",
      datePublished: "2026-02-01",
      dateModified: "2026-03-01",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: titles[slug] || "Trading Strategy Comparison",
          author: ORG,
          publisher: ORG,
          datePublished: "2026-02-01",
          dateModified: "2026-03-01",
          mainEntityOfPage: SITE_URL + pathname,
        },
      ],
    };
  }

  // Complete Guide
  if (pathname === "/complete-guide") {
    return {
      title: "The Complete Trading Strategies Guide — Everything You Need to Know",
      description: "The definitive guide to trading strategies: backtesting, curve fitting, going live, risk management, psychology, and 50+ questions answered honestly.",
      canonical: SITE_URL + "/complete-guide",
      type: "article",
      keywords: "trading strategies guide, how to backtest, curve fitting trading, when to go live trading, trading risk management, trading psychology, systematic trading guide, proven trading strategies",
      datePublished: "2026-03-30",
      dateModified: "2026-03-30",
      schema: [
        { "@context": "https://schema.org", "@type": "Article", headline: "The Complete Trading Strategies Guide", author: ORG, publisher: ORG, datePublished: "2026-03-30", dateModified: "2026-03-30", mainEntityOfPage: SITE_URL + "/complete-guide" },
      ],
    };
  }

  // Strategy Tester Landing
  if (pathname === "/strategy-tester") {
    return {
      title: "Strategy Tester — Backtesting Software That Matches TradingView Trade-for-Trade",
      description: "Backtest trading strategies with 100% TradingView accuracy. 176/176 trades matched exactly. Monte Carlo simulation, walk-forward optimization, curve-fit detection, AI analysis. Test RSI, MACD, Bollinger Bands on any stock. Free demo.",
      canonical: SITE_URL + "/strategy-tester",
      type: "website",
      keywords: "backtesting software, strategy tester, backtest trading strategy, trading strategy backtesting, TradingView strategy tester alternative, free backtesting tool, Python backtesting, Monte Carlo trading, walk-forward optimization, nifty backtesting tool, backtesting software india",
      datePublished: "2026-04-02",
      dateModified: "2026-04-10",
      schema: [
        { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Strategy Tester", description: "Backtesting software that matches TradingView trade-for-trade. Monte Carlo, walk-forward, confidence scoring, curve-fit detection, AI analysis.", applicationCategory: "FinanceApplication", operatingSystem: "Windows, macOS, Linux", downloadUrl: SITE_URL + "/downloads/StrategyTester_v2.0.zip", softwareVersion: "2.0", offers: [{ "@type": "Offer", name: "Monthly", price: "29", priceCurrency: "USD" }, { "@type": "Offer", name: "Annual", price: "99", priceCurrency: "USD" }, { "@type": "Offer", name: "Lifetime", price: "299", priceCurrency: "USD" }] },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
          { "@type": "Question", name: "Is backtesting reliable? Does it actually work?", acceptedAnswer: { "@type": "Answer", text: "Backtesting is reliable when the execution model is accurate and results are validated. Strategy Tester uses a TradingView-matched execution model (verified 176/176 trades) plus Monte Carlo and walk-forward validation." }},
          { "@type": "Question", name: "Why doesn't my TradingView backtest match live trading?", acceptedAnswer: { "@type": "Answer", text: "TradingView uses simplified intrabar assumptions and perfect fills. These can make backtests 30-50% too optimistic. Strategy Tester replicates TradingView's exact execution model and adds validation tools." }},
          { "@type": "Question", name: "How do I know if my strategy is overfit?", acceptedAnswer: { "@type": "Answer", text: "Strategy Tester includes curve-fit detection with 6 statistical tests plus walk-forward optimization — the gold standard for detecting overfitting." }},
          { "@type": "Question", name: "Can I backtest without coding?", acceptedAnswer: { "@type": "Answer", text: "Yes. Strategy Tester includes a Web Dashboard where you select a strategy, enter a ticker, and click Run. No coding needed. PineScript files can also be uploaded directly." }},
          { "@type": "Question", name: "Does it support Indian stocks?", acceptedAnswer: { "@type": "Answer", text: "Yes. Strategy Tester supports Indian stocks via NSE (.NS) and BSE (.BO) tickers, including Nifty 50 and Bank Nifty. Also supports US stocks, forex, and crypto." }},
          { "@type": "Question", name: "Is my strategy data safe?", acceptedAnswer: { "@type": "Answer", text: "Strategy Tester runs 100% on your local machine. Your strategies and data never leave your computer." }},
        ]},
      ],
    };
  }

  // Strategy Tester Demo
  if (pathname === "/strategy-tester/demo") {
    return {
      title: "Strategy Tester Demo — Backtest Trading Strategies on Any Stock Free",
      description: "Test RSI, MACD, Bollinger Bands, EMA crossover, and Supertrend strategies on any stock with real historical data. Free online backtesting tool.",
      canonical: SITE_URL + "/strategy-tester/demo",
      type: "website",
      keywords: "backtest trading strategy free, strategy tester demo, RSI backtest, MACD backtest, stock backtesting online, free backtesting tool",
      datePublished: "2026-04-02",
      dateModified: "2026-04-02",
      schema: [
        { "@context": "https://schema.org", "@type": "WebApplication", name: "Strategy Tester Demo", description: "Free online trading strategy backtesting tool", applicationCategory: "FinanceApplication", operatingSystem: "Web", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      ],
    };
  }

  // Strategy Tester Download
  if (pathname === "/strategy-tester/download") {
    return {
      title: "Download Strategy Tester — Free Backtesting Software for Trading Strategies",
      description: "Download Strategy Tester for Windows, macOS, and Linux. The most accurate backtesting software that matches TradingView trade-for-trade. 50+ indicators, Monte Carlo simulation, walk-forward optimization, AI analysis. Free download.",
      canonical: SITE_URL + "/strategy-tester/download",
      type: "website",
      keywords: "download strategy tester, download backtesting software, free backtesting tool download, trading strategy backtester download, strategy tester for windows, strategy tester for mac, download strategy backtester, backtesting software free download",
      datePublished: "2026-04-10",
      dateModified: "2026-04-10",
      schema: [
        { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Strategy Tester", description: "100% TradingView-accurate backtesting software with Monte Carlo, walk-forward, and AI analysis", applicationCategory: "FinanceApplication", operatingSystem: "Windows, macOS, Linux", downloadUrl: SITE_URL + "/downloads/StrategyTester_v2.0.zip", fileSize: "221KB", softwareVersion: "2.0", offers: { "@type": "Offer", price: "29", priceCurrency: "USD" } },
      ],
    };
  }

  // Stock Screener
  if (pathname === "/stock-screener") {
    return {
      title: "Free Stock Screener — Filter S&P 100 by RSI, Bollinger Bands, IBS & More",
      description: "Free technical stock screener for S&P 100 stocks. Filter by RSI(2), Bollinger Bands, IBS, price, daily change, and 200-day SMA. Sortable results with real market data.",
      canonical: SITE_URL + "/stock-screener",
      type: "website",
      keywords: "free stock screener, stock screener RSI, oversold stocks screener, technical analysis screener, S&P 100 stock filter, mean reversion stock screener, Bollinger Bands screener",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Stock Screener",
          description: "Free technical stock screener for S&P 100 with RSI, BB, IBS, and SMA filters.",
          url: SITE_URL + "/stock-screener",
          applicationCategory: "FinanceApplication",
        },
      ],
    };
  }

  // Market Scanner
  if (pathname === "/market-scanner") {
    return {
      title: "Daily Market Scanner — Free RSI(2), Bollinger Bands & IBS Signals Today",
      description: "Free daily market scanner showing which S&P 100 stocks are triggering RSI(2) oversold, Bollinger Bands mean reversion, and IBS buy signals right now. Updated every trading day.",
      canonical: SITE_URL + "/market-scanner",
      type: "website",
      keywords: "daily market scanner, RSI oversold stocks today, Bollinger Bands buy signals, IBS trading signals, mean reversion scanner, free stock scanner, oversold stocks S&P 500",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Daily Market Scanner",
          description: "Free daily scanner for RSI(2), Bollinger Bands, and IBS signals on S&P 100 stocks.",
          url: SITE_URL + "/market-scanner",
          applicationCategory: "FinanceApplication",
        },
      ],
    };
  }

  // Market Dashboard
  if (pathname === "/market-dashboard") {
    return {
      title: "Live Market Dashboard — Free Stock Heatmap, Market Movers & Economic Calendar",
      description: "Free live market dashboard with S&P 500 heatmap, market movers, economic calendar, and technical analysis. Track indices, forex, crypto, and commodities in real time.",
      canonical: SITE_URL + "/market-dashboard",
      type: "website",
      keywords: "live stock market dashboard, free stock market heatmap, market overview today, stock market movers today, economic calendar trading, S&P 500 heatmap live, market dashboard free, trading dashboard",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Live Market Dashboard",
          description: "Free live market dashboard with heatmap, movers, calendar, and technical analysis.",
          url: SITE_URL + "/market-dashboard",
          applicationCategory: "FinanceApplication",
        },
      ],
    };
  }

  // Custom Index Builder
  if (pathname === "/custom-index-builder") {
    return {
      title: "Custom Index Builder — Create Your Own Weighted Stock Index | Free Tool",
      description: "Build and visualize custom weighted stock indices. Compare your custom index against SPY, QQQ, or any benchmark. Free tool with performance stats, Sharpe ratio, and max drawdown analysis.",
      canonical: SITE_URL + "/custom-index-builder",
      type: "website",
      keywords: "custom index builder, create stock index, portfolio index tool, weighted stock index, custom benchmark builder, portfolio performance tracker",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Custom Index Builder",
          description: "Build custom weighted stock indices and compare against benchmarks.",
          url: SITE_URL + "/custom-index-builder",
          applicationCategory: "FinanceApplication",
        },
      ],
    };
  }

  // Position Sizing Calculator
  if (pathname === "/position-sizing-calculator") {
    return {
      title: "Position Sizing Calculator — Free Trading Tool | TopTradingStrategy.com",
      description: "Free position sizing calculator for day trading and swing trading. Calculate exactly how many shares to buy based on your account size, risk percentage, and stop loss distance.",
      canonical: SITE_URL + "/position-sizing-calculator",
      type: "website",
      keywords: "position sizing calculator, trading calculator, how many shares to buy, risk per trade calculator, position size formula",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Position Sizing Calculator",
          description: "Free position sizing calculator for traders.",
          url: SITE_URL + "/position-sizing-calculator",
          applicationCategory: "FinanceApplication",
        },
      ],
    };
  }

  // Blog
  if (pathname === "/blog") {
    return {
      title: "Trading Blog — Market Insights, Strategy Analysis & Education",
      description: "Expert trading articles covering strategy analysis, backtesting methodology, trading psychology, and market insights.",
      canonical: SITE_URL + "/blog",
      type: "website",
      keywords: "trading blog, trading strategy articles, day trading education, swing trading insights, backtesting articles",
    };
  }

  // Flagship blog post — custom index guide
  if (pathname === "/blog/how-to-build-your-own-stock-market-index") {
    return {
      title: "How to Build Your Own Stock Market Index for Free — Step-by-Step Guide",
      description: "Learn how to create your own custom stock market index for free. Compare your portfolio to the S&P 500, benchmark mutual funds, and analyze performance with our Custom Index Builder tool.",
      canonical: SITE_URL + pathname,
      type: "article",
      keywords: "create your own stock market index, build custom stock index, custom index builder, compare portfolio to S&P 500, is my mutual fund beating the market, free tool to create custom stock index",
      datePublished: "2026-03-29",
      dateModified: "2026-03-29",
      schema: [
        { "@context": "https://schema.org", "@type": "Article", headline: "How to Build Your Own Stock Market Index for Free", author: ORG, publisher: ORG, datePublished: "2026-03-29", dateModified: "2026-03-29", mainEntityOfPage: SITE_URL + pathname },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
          { "@type": "Question", name: "Can I create my own stock market index?", acceptedAnswer: { "@type": "Answer", text: "Yes. Our free Custom Index Builder lets you create one in about 60 seconds." } },
          { "@type": "Question", name: "How do I compare my portfolio to the S&P 500?", acceptedAnswer: { "@type": "Answer", text: "Enter your holdings into the Custom Index Builder, select SPY as benchmark, and click Build Index." } },
          { "@type": "Question", name: "Is my mutual fund outperforming the market?", acceptedAnswer: { "@type": "Answer", text: "Enter your fund's top holdings and compare against SPY. If the simple basket outperforms after fees, the manager isn't adding value." } },
          { "@type": "Question", name: "What is a good Sharpe ratio?", acceptedAnswer: { "@type": "Answer", text: "Above 0.5 is acceptable, above 1.0 is good, above 1.5 is excellent. The S&P 500's long-term Sharpe is approximately 0.4-0.6." } },
          { "@type": "Question", name: "How much does it cost to create a custom index?", acceptedAnswer: { "@type": "Answer", text: "Our Custom Index Builder is completely free. Professional platforms charge $89-$250+/month." } },
        ]},
      ],
    };
  }

  // Blog posts — generic fallback
  if (pathname.startsWith("/blog/")) {
    return {
      title: "Trading Insights — TopTradingStrategy.com Blog",
      description: "Expert trading article from the TopTradingStrategy.com research team.",
      canonical: SITE_URL + pathname,
      type: "article",
      keywords: "trading strategy, backtested trading, trading education",
    };
  }

  // Privacy Policy
  if (pathname === "/privacy-policy") {
    return {
      title: "Privacy Policy — TopTradingStrategy.com",
      description: "Privacy policy for TopTradingStrategy.com.",
      canonical: SITE_URL + "/privacy-policy",
      type: "website",
      keywords: "",
      robots: "noindex, follow",
    };
  }

  // Terms
  if (pathname === "/terms") {
    return {
      title: "Terms of Service & Disclaimer — TopTradingStrategy.com",
      description: "Terms of service and financial disclaimer for TopTradingStrategy.com.",
      canonical: SITE_URL + "/terms",
      type: "website",
      keywords: "",
      robots: "noindex, follow",
    };
  }

  // About
  if (pathname === "/about") {
    return {
      title: "About TopTradingStrategy.com — Our Mission, Methodology & Editorial Standards",
      description: "TopTradingStrategy.com provides traders with proven, backtested trading strategies. Learn about our research methodology, editorial standards, and commitment to quantitative trading education.",
      canonical: SITE_URL + "/about",
      type: "website",
      keywords: "about top trading strategy, trading education, backtested strategies, quantitative trading research",
    };
  }

  // 404 fallback
  return {
    title: "404 — Page Not Found | TopTradingStrategy.com",
    description: "The page you're looking for doesn't exist.",
    canonical: SITE_URL + "/404",
    type: "website",
    keywords: "",
    robots: "noindex, nofollow",
  };
}
