import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import Footer from "@/components/Footer";
import TradingViewWidget from "@/components/TradingViewWidget";
import { Card, CardContent } from "@/components/ui/card";
import { BarChart3, TrendingUp, Calendar, Target, ArrowRight, Activity } from "lucide-react";

const TICKER_TAPE_CONFIG = {
  symbols: [
    { proName: "AMEX:SPY", title: "S&P 500" },
    { proName: "NASDAQ:QQQ", title: "Nasdaq 100" },
    { proName: "AMEX:DIA", title: "Dow Jones" },
    { proName: "AMEX:IWM", title: "Russell 2000" },
    { proName: "CBOE:VIX", title: "VIX" },
    { proName: "AAPL", title: "Apple" },
    { proName: "MSFT", title: "Microsoft" },
    { proName: "NVDA", title: "NVIDIA" },
    { proName: "AMZN", title: "Amazon" },
    { proName: "GOOGL", title: "Google" },
    { proName: "META", title: "Meta" },
    { proName: "TSLA", title: "Tesla" },
  ],
  showSymbolLogo: true,
  displayMode: "adaptive",
};

const MARKET_OVERVIEW_CONFIG = {
  showChart: true,
  showFloatingTooltip: true,
  tabs: [
    {
      title: "Indices",
      symbols: [
        { s: "AMEX:SPY", d: "S&P 500" },
        { s: "NASDAQ:QQQ", d: "Nasdaq 100" },
        { s: "AMEX:DIA", d: "Dow Jones" },
        { s: "AMEX:IWM", d: "Russell 2000" },
        { s: "TVC:VIX", d: "VIX" },
      ],
    },
    {
      title: "Forex",
      symbols: [
        { s: "FX:EURUSD", d: "EUR/USD" },
        { s: "FX:GBPUSD", d: "GBP/USD" },
        { s: "FX:USDJPY", d: "USD/JPY" },
        { s: "FX:AUDUSD", d: "AUD/USD" },
      ],
    },
    {
      title: "Crypto",
      symbols: [
        { s: "BITSTAMP:BTCUSD", d: "Bitcoin" },
        { s: "BITSTAMP:ETHUSD", d: "Ethereum" },
        { s: "BINANCE:SOLUSDT", d: "Solana" },
      ],
    },
    {
      title: "Commodities",
      symbols: [
        { s: "TVC:GOLD", d: "Gold" },
        { s: "TVC:SILVER", d: "Silver" },
        { s: "NYMEX:CL1!", d: "Crude Oil" },
      ],
    },
  ],
};

const HEATMAP_CONFIG = {
  dataSource: "SPX500",
  grouping: "sector",
  blockSize: "market_cap_basic",
  blockColor: "change",
  hasTopBar: true,
  isZoomEnabled: true,
  hasSymbolTooltip: true,
};

const HOTLISTS_CONFIG = {
  exchange: "US",
  showChart: true,
  showSymbolLogo: true,
  dateRange: "1D",
};

const CALENDAR_CONFIG = {
  importanceFilter: "-1,0,1",
  showChart: true,
};

const TECHNICAL_ANALYSIS_CONFIG = {
  symbol: "AMEX:SPY",
  interval: "1D",
  showIntervalTabs: true,
};

export default function MarketDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Live Market Dashboard — Free Stock Heatmap, Market Movers & Economic Calendar"
        description="Free live market dashboard with S&P 500 heatmap, market movers, economic calendar, and technical analysis. Track indices, forex, crypto, and commodities in real time. Updated live during market hours."
        canonicalPath="/market-dashboard"
        type="website"
        keywords="live stock market dashboard, free stock market heatmap, market overview today, stock market movers today, economic calendar trading, S&P 500 heatmap live, market dashboard free, trading dashboard, live market data, stock market today"
      />
      <Navigation />

      {/* Ticker Tape — full width, outside container */}
      <div className="w-full border-b border-slate-700/30">
        <TradingViewWidget
          widgetType="ticker-tape"
          config={TICKER_TAPE_CONFIG}
          height={46}
        />
      </div>

      <main className="container py-8">
        <Breadcrumbs items={[{ label: "Market Dashboard" }]} />

        <section className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-3 flex items-center gap-3">
            <Activity className="w-9 h-9 text-blue-400 flex-shrink-0" />
            Live Market Dashboard
          </h1>
          <p className="text-slate-300 max-w-3xl">
            Real-time market data powered by TradingView. Track the <strong>S&P 500 heatmap</strong>, today's biggest <strong>market movers</strong>, upcoming <strong>economic events</strong>, and <strong>technical analysis signals</strong> — all in one place, completely free.
          </p>
        </section>

        {/* Market Overview */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            Market Overview
          </h2>
          <p className="text-sm text-slate-400 mb-4">
            Live prices and charts for major indices, forex pairs, cryptocurrencies, and commodities. Click any instrument for detailed chart.
          </p>
          <div className="rounded-xl overflow-hidden border border-slate-700/50">
            <TradingViewWidget
              widgetType="market-overview"
              config={MARKET_OVERVIEW_CONFIG}
              height={400}
            />
          </div>
        </section>

        {/* S&P 500 Heatmap */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-green-400" />
            S&P 500 Stock Heatmap
          </h2>
          <p className="text-sm text-slate-400 mb-4">
            Visual overview of every stock in the S&P 500, grouped by sector and sized by market cap. Green means the stock is up today, red means down. The larger the block, the bigger the company. Click any stock for details.
          </p>
          <div className="rounded-xl overflow-hidden border border-slate-700/50">
            <TradingViewWidget
              widgetType="stock-heatmap"
              config={HEATMAP_CONFIG}
              height={600}
            />
          </div>
        </section>

        {/* Market Movers */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-orange-400" />
            Market Movers — Today's Top Gainers, Losers & Most Active
          </h2>
          <p className="text-sm text-slate-400 mb-4">
            The stocks making the biggest moves right now. Use the tabs to switch between top gainers, biggest losers, and most actively traded stocks by volume.
          </p>
          <div className="rounded-xl overflow-hidden border border-slate-700/50">
            <TradingViewWidget
              widgetType="hotlists"
              config={HOTLISTS_CONFIG}
              height={400}
            />
          </div>
        </section>

        {/* Economic Calendar */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-purple-400" />
            Economic Calendar — Upcoming Events & Earnings
          </h2>
          <p className="text-sm text-slate-400 mb-4">
            Key economic events that move markets: FOMC rate decisions, CPI inflation reports, employment data, GDP releases, and earnings announcements. Plan your trades around these dates.
          </p>
          <div className="rounded-xl overflow-hidden border border-slate-700/50">
            <TradingViewWidget
              widgetType="events"
              config={CALENDAR_CONFIG}
              height={400}
            />
          </div>
        </section>

        {/* Technical Analysis */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-400" />
            Technical Analysis — SPY (S&P 500 ETF)
          </h2>
          <p className="text-sm text-slate-400 mb-4">
            Real-time buy, sell, and neutral signals for SPY based on moving averages and oscillators across multiple timeframes. A quick pulse check on overall market direction.
          </p>
          <div className="rounded-xl overflow-hidden border border-slate-700/50">
            <TradingViewWidget
              widgetType="technical-analysis"
              config={TECHNICAL_ANALYSIS_CONFIG}
              height={400}
            />
          </div>
        </section>

        {/* Cross-links */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-6">Take Action on What You See</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/custom-index-builder" className="group">
              <Card className="bg-slate-800/50 border-slate-700/50 hover:border-cyan-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <BarChart3 className="w-6 h-6 text-cyan-400 mb-2" />
                  <h3 className="font-semibold text-white text-sm group-hover:text-cyan-400 transition mb-1">Build a Custom Index</h3>
                  <p className="text-xs text-slate-500">Create a weighted index from any stocks and compare against benchmarks.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/strategy-quiz" className="group">
              <Card className="bg-slate-800/50 border-slate-700/50 hover:border-cyan-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <Target className="w-6 h-6 text-cyan-400 mb-2" />
                  <h3 className="font-semibold text-white text-sm group-hover:text-cyan-400 transition mb-1">Find Your Strategy</h3>
                  <p className="text-xs text-slate-500">Take the quiz to get personalized strategy recommendations.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/position-sizing-calculator" className="group">
              <Card className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <TrendingUp className="w-6 h-6 text-blue-400 mb-2" />
                  <h3 className="font-semibold text-white text-sm group-hover:text-blue-400 transition mb-1">Position Sizing Calculator</h3>
                  <p className="text-xs text-slate-500">Calculate how many shares to buy based on your risk tolerance.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/strategy/rsi-2-mean-reversion" className="group">
              <Card className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <ArrowRight className="w-6 h-6 text-green-400 mb-2" />
                  <h3 className="font-semibold text-white text-sm group-hover:text-green-400 transition mb-1">Top Strategy: RSI(2)</h3>
                  <p className="text-xs text-slate-500">75-79% win rate mean reversion strategy with complete rules.</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>
      </main>

      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Live Market Dashboard",
        description: "Free live market dashboard with S&P 500 heatmap, market movers, economic calendar, and technical analysis.",
        url: "https://toptradingstrategy.com/market-dashboard",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }) }} />
    </div>
  );
}
