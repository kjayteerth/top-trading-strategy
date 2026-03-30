import { useState, useEffect } from "react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Loader2, AlertTriangle, TrendingDown, TrendingUp,
  ArrowRight, Clock, BarChart3, Target, Activity, RefreshCw
} from "lucide-react";

interface Signal {
  symbol: string;
  name: string;
  price: number;
  change_pct: number;
  rsi2?: number;
  sma200?: number;
  above_sma200?: boolean;
  bb_lower?: number;
  bb_middle?: number;
  ibs?: number;
}

interface ScanResult {
  scan_date: string;
  market_status: string;
  rsi2_signals: Signal[];
  bollinger_signals: Signal[];
  ibs_signals: Signal[];
  universe_size: number;
  scan_duration_ms: number;
  from_cache: boolean;
}

export default function MarketScanner() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [data, setData] = useState<ScanResult | null>(null);

  const fetchScan = async () => {
    setLoading(true);
    setError("");
    try {
      const apiBase = import.meta.env.VITE_API_URL || "";
      const res = await fetch(`${apiBase}/api/scanner`);
      if (!res.ok) {
        const err = await res.json().catch(() => ({ detail: "Server error" }));
        throw new Error(err.detail || `Error ${res.status}`);
      }
      const result: ScanResult = await res.json();
      setData(result);
    } catch (e: any) {
      setError(e.message || "Failed to load scanner results");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchScan(); }, []);

  const totalSignals = data ? data.rsi2_signals.length + data.bollinger_signals.length + data.ibs_signals.length : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Daily Market Scanner — Free RSI(2), Bollinger Bands & IBS Signals Today"
        description="Free daily market scanner showing which S&P 100 stocks are triggering RSI(2) oversold, Bollinger Bands mean reversion, and IBS buy signals right now. Updated every trading day."
        canonicalPath="/market-scanner"
        type="website"
        keywords="daily market scanner, RSI oversold stocks today, Bollinger Bands buy signals, IBS trading signals, mean reversion scanner, free stock scanner, oversold stocks S&P 500, trading signals today"
      />
      <Navigation />

      <main className="container py-8">
        <Breadcrumbs items={[{ label: "Market Scanner" }]} />

        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          {/* Main Content */}
          <div>
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2 flex items-center gap-3">
                  <Activity className="w-8 h-8 text-green-400 flex-shrink-0" />
                  Daily Market Scanner
                </h1>
                <p className="text-slate-300 max-w-2xl">
                  Stocks from the S&P 100 currently triggering <strong>mean reversion buy signals</strong> based on our backtested strategies. Scanned daily using the same rules from our strategy guides.
                </p>
              </div>
              <button
                onClick={fetchScan}
                disabled={loading}
                className="flex items-center gap-1 text-sm text-slate-400 hover:text-white transition px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700/50 flex-shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </button>
            </div>

            {/* Status Bar */}
            {data && (
              <div className="flex flex-wrap items-center gap-4 mb-6 text-sm">
                <Badge className={`${data.market_status === "open" ? "bg-green-500/20 text-green-300 border-green-500/50" : "bg-slate-700/50 text-slate-300 border-slate-600"}`}>
                  Market {data.market_status === "open" ? "Open" : "Closed"}
                </Badge>
                <span className="text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  Scanned: {data.scan_date}
                </span>
                <span className="text-slate-500">
                  {totalSignals} signal{totalSignals !== 1 ? "s" : ""} found across {data.universe_size} stocks
                </span>
                {data.from_cache && (
                  <span className="text-slate-600 text-xs">(cached)</span>
                )}
              </div>
            )}

            {/* Loading */}
            {loading && (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
                <span className="ml-3 text-slate-400">Scanning S&P 100 stocks...</span>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-6 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-red-300">{error}</p>
                  <button onClick={fetchScan} className="text-xs text-red-400 hover:text-red-300 mt-1 underline">Try again</button>
                </div>
              </div>
            )}

            {data && !loading && (
              <>
                {/* RSI(2) Signals */}
                <section className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                      <Target className="w-5 h-5 text-blue-400" />
                      RSI(2) Oversold Signals
                      <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/50 text-xs ml-1">{data.rsi2_signals.length}</Badge>
                    </h2>
                    <Link href="/strategy/rsi-2-mean-reversion" className="text-xs text-blue-400 hover:text-blue-300 transition flex items-center gap-1">
                      Learn strategy <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                  <p className="text-xs text-slate-500 mb-3">Stocks with RSI(2) below 10 and price above the 200-day SMA — the highest-probability mean reversion setup (75-79% historical win rate).</p>

                  {data.rsi2_signals.length > 0 ? (
                    <div className="space-y-2">
                      {data.rsi2_signals.map(s => (
                        <Card key={s.symbol} className="bg-slate-800/30 border-slate-700/30">
                          <CardContent className="pt-3 pb-3 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="font-bold text-white text-sm w-14">{s.symbol}</span>
                              <span className="text-slate-500 text-xs hidden sm:inline">{s.name}</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                              <span className="text-white font-medium">${s.price}</span>
                              <span className={`flex items-center gap-0.5 ${s.change_pct >= 0 ? "text-green-400" : "text-red-400"}`}>
                                {s.change_pct >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                {s.change_pct > 0 ? "+" : ""}{s.change_pct}%
                              </span>
                              <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/50 text-xs">RSI: {s.rsi2}</Badge>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <Card className="bg-slate-800/20 border-slate-700/30">
                      <CardContent className="pt-6 pb-6 text-center">
                        <p className="text-slate-500 text-sm">No RSI(2) oversold stocks today. The market may be overbought — fewer mean reversion opportunities in strong uptrends.</p>
                      </CardContent>
                    </Card>
                  )}
                </section>

                {/* Bollinger Bands Signals */}
                <section className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-purple-400" />
                      Bollinger Bands Reversal Signals
                      <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/50 text-xs ml-1">{data.bollinger_signals.length}</Badge>
                    </h2>
                    <Link href="/strategy/bollinger-bands-mean-reversion" className="text-xs text-purple-400 hover:text-purple-300 transition flex items-center gap-1">
                      Learn strategy <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                  <p className="text-xs text-slate-500 mb-3">Stocks that closed below the lower Bollinger Band yesterday and bounced back inside today — the "close back inside" reversal signal (60-70% win rate).</p>

                  {data.bollinger_signals.length > 0 ? (
                    <div className="space-y-2">
                      {data.bollinger_signals.map(s => (
                        <Card key={s.symbol} className="bg-slate-800/30 border-slate-700/30">
                          <CardContent className="pt-3 pb-3 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="font-bold text-white text-sm w-14">{s.symbol}</span>
                              <span className="text-slate-500 text-xs hidden sm:inline">{s.name}</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                              <span className="text-white font-medium">${s.price}</span>
                              <span className={`flex items-center gap-0.5 ${s.change_pct >= 0 ? "text-green-400" : "text-red-400"}`}>
                                {s.change_pct >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                {s.change_pct > 0 ? "+" : ""}{s.change_pct}%
                              </span>
                              <span className="text-xs text-slate-500">Target: ${s.bb_middle}</span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <Card className="bg-slate-800/20 border-slate-700/30">
                      <CardContent className="pt-6 pb-6 text-center">
                        <p className="text-slate-500 text-sm">No Bollinger Band reversal signals today. Stocks are trading within normal volatility ranges.</p>
                      </CardContent>
                    </Card>
                  )}
                </section>

                {/* IBS Signals */}
                <section className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                      <TrendingDown className="w-5 h-5 text-cyan-400" />
                      IBS (Internal Bar Strength) Signals
                      <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/50 text-xs ml-1">{data.ibs_signals.length}</Badge>
                    </h2>
                    <Link href="/strategy/internal-bar-strength" className="text-xs text-cyan-400 hover:text-cyan-300 transition flex items-center gap-1">
                      Learn strategy <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                  <p className="text-xs text-slate-500 mb-3">Stocks where yesterday's IBS was below 0.20 — meaning the stock closed in the bottom 20% of its daily range, signaling a likely bounce today (60-70% win rate).</p>

                  {data.ibs_signals.length > 0 ? (
                    <div className="space-y-2">
                      {data.ibs_signals.map(s => (
                        <Card key={s.symbol} className="bg-slate-800/30 border-slate-700/30">
                          <CardContent className="pt-3 pb-3 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="font-bold text-white text-sm w-14">{s.symbol}</span>
                              <span className="text-slate-500 text-xs hidden sm:inline">{s.name}</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                              <span className="text-white font-medium">${s.price}</span>
                              <span className={`flex items-center gap-0.5 ${s.change_pct >= 0 ? "text-green-400" : "text-red-400"}`}>
                                {s.change_pct >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                {s.change_pct > 0 ? "+" : ""}{s.change_pct}%
                              </span>
                              <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/50 text-xs">IBS: {s.ibs}</Badge>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <Card className="bg-slate-800/20 border-slate-700/30">
                      <CardContent className="pt-6 pb-6 text-center">
                        <p className="text-slate-500 text-sm">No IBS oversold signals yesterday. Stocks closed in the upper portion of their daily ranges.</p>
                      </CardContent>
                    </Card>
                  )}
                </section>

                {/* Disclaimer */}
                <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4 mb-6">
                  <p className="text-xs text-slate-400">
                    <AlertTriangle className="w-3.5 h-3.5 text-yellow-400 inline mr-1" />
                    <strong>Disclaimer:</strong> These signals are for educational purposes only and do not constitute investment advice. Past backtested performance does not guarantee future results. Always do your own research and use proper risk management before entering any trade. See our full <Link href="/terms" className="text-blue-400 hover:text-blue-300">Terms & Disclaimer</Link>.
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-4">
            {/* How It Works */}
            <Card className="bg-blue-500/5 border-blue-500/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-blue-400">How the Scanner Works</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-slate-300 space-y-2">
                <p>Every day, we scan the <strong>S&P 100</strong> — the 100 largest US stocks — for signals from three proven mean reversion strategies.</p>
                <p><strong>RSI(2) &lt; 10:</strong> The stock's 2-day RSI has dropped to an extreme oversold level while still in a long-term uptrend (above 200-day SMA).</p>
                <p><strong>Bollinger Bands:</strong> The stock touched below the lower band yesterday and closed back inside today — the "snap back" signal.</p>
                <p><strong>IBS &lt; 0.20:</strong> Yesterday the stock closed in the bottom 20% of its daily range — statistically likely to bounce.</p>
                <p className="text-slate-500 pt-1">Data sourced from Yahoo Finance. Signals update after market close.</p>
              </CardContent>
            </Card>

            {/* Strategy Links */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-slate-400 uppercase tracking-wider">Learn the Strategies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5">
                <Link href="/strategy/rsi-2-mean-reversion" className="flex items-center gap-1 text-sm text-slate-400 hover:text-blue-400 transition py-1">
                  <ArrowRight className="w-3 h-3" /> RSI(2) Mean Reversion (75% win rate)
                </Link>
                <Link href="/strategy/bollinger-bands-mean-reversion" className="flex items-center gap-1 text-sm text-slate-400 hover:text-purple-400 transition py-1">
                  <ArrowRight className="w-3 h-3" /> Bollinger Bands Mean Reversion
                </Link>
                <Link href="/strategy/internal-bar-strength" className="flex items-center gap-1 text-sm text-slate-400 hover:text-cyan-400 transition py-1">
                  <ArrowRight className="w-3 h-3" /> Internal Bar Strength (IBS)
                </Link>
              </CardContent>
            </Card>

            {/* Related Tools */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-slate-400 uppercase tracking-wider">Related Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5">
                <Link href="/market-dashboard" className="flex items-center gap-1 text-sm text-slate-400 hover:text-blue-400 transition py-1">
                  <ArrowRight className="w-3 h-3" /> Live Market Dashboard
                </Link>
                <Link href="/position-sizing-calculator" className="flex items-center gap-1 text-sm text-slate-400 hover:text-blue-400 transition py-1">
                  <ArrowRight className="w-3 h-3" /> Position Sizing Calculator
                </Link>
                <Link href="/custom-index-builder" className="flex items-center gap-1 text-sm text-slate-400 hover:text-blue-400 transition py-1">
                  <ArrowRight className="w-3 h-3" /> Custom Index Builder
                </Link>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>

      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Daily Market Scanner",
        description: "Free daily scanner showing RSI(2), Bollinger Bands, and IBS buy signals for S&P 100 stocks.",
        url: "https://toptradingstrategy.com/market-scanner",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }) }} />
    </div>
  );
}
