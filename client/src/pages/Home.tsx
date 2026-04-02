import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, TrendingUp, BarChart3, Zap, Target, Download, FileText, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import SEOHead from "@/components/SEOHead";
import { strategies, masterPdfUrl, performanceData } from "@/data/strategies";
import Footer from "@/components/Footer";

export default function Home() {
  const [selectedStrategy, setSelectedStrategy] = useState(strategies[0]);
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="8 Proven Backtested Trading Strategies | TopTradingStrategy"
        description="8 proven, backtested trading strategies for US stocks. Complete entry/exit rules, Pine Script code, and 10+ years of performance data."
        canonicalPath="/"
        keywords="trading strategies, day trading strategies, swing trading strategies, backtested trading strategies, mean reversion trading, trend following strategy, RSI trading strategy, best trading strategies for beginners, profitable trading systems, Pine Script trading strategies"
      />
      <Navigation />

      {/* Main Content */}
      <main className="container py-12">
        {/* Hero Section */}
        <section className="mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl font-bold text-white mb-4">
                8 Proven Intraday & Swing Trading Strategies for US Stocks
              </h1>
              <p className="text-lg text-slate-300 mb-6">
                Discover the most profitable and reliable <strong>day trading strategies</strong>, <strong>swing trading systems</strong>, and <strong>mean reversion trading techniques</strong> used by professional traders. Our comprehensive collection includes <strong>backtested trading strategies</strong> with 10+ years of historical validation, detailed <strong>entry and exit rules</strong>, precise <strong>take-profit and stop-loss levels</strong>, and complete <strong>Pine Script code for TradingView</strong> automation.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                  <div className="text-3xl font-bold text-blue-400">8</div>
                  <div className="text-sm text-slate-400">Strategies</div>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                  <div className="text-3xl font-bold text-green-400">10+</div>
                  <div className="text-sm text-slate-400">Years Backtested</div>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                  <div className="text-3xl font-bold text-purple-400">60%+</div>
                  <div className="text-sm text-slate-400">Win Rate</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl p-8 border border-blue-500/20 relative overflow-hidden">
              <img src="/images/hero-trading-dashboard.jpg" alt="Professional trading dashboard showing stock charts, technical indicators, and market data on a dark-themed interface" loading="eager" className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none" />
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-white">Mean Reversion & Trend Following</h3>
                    <p className="text-sm text-slate-400">Proven strategies for oversold/overbought conditions</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Target className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-white">Mechanical Trading Rules</h3>
                    <p className="text-sm text-slate-400">Clear entry/exit rules for Pine Script automation</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <BarChart3 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-white">Extensively Backtested</h3>
                    <p className="text-sm text-slate-400">All strategies validated across 10+ years of data</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Strategy Comparison */}
        <section id="strategies" className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-2">Trading Strategy Comparison</h2>
          <p className="text-slate-400 mb-6">Compare the performance metrics of our best <strong>algorithmic trading strategies</strong> and <strong>automated trading systems</strong>. Click any strategy to preview, or visit its dedicated page for the full deep-dive:</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {strategies.map((strategy) => (
              <Card
                key={strategy.id}
                className={`cursor-pointer transition-all border-2 ${
                  selectedStrategy.id === strategy.id
                    ? "border-blue-500 bg-blue-500/10"
                    : "border-slate-700/50 hover:border-slate-600"
                } bg-slate-800/50 backdrop-blur`}
                onClick={() => setSelectedStrategy(strategy)}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-white">{strategy.name}</CardTitle>
                  <CardDescription className="text-xs text-slate-400">{strategy.creator}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-400">Win Rate:</span>
                    <span className="text-sm font-semibold text-green-400">{strategy.winRate}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-400">Avg Gain:</span>
                    <span className="text-sm font-semibold text-blue-400">{strategy.avgGain}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-400">Profit Factor:</span>
                    <span className="text-sm font-semibold text-purple-400">{strategy.profitFactor}</span>
                  </div>
                  <Link
                    href={`/strategy/${strategy.slug}`}
                    className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition mt-2 pt-2 border-t border-slate-700/50"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Full strategy guide <ArrowRight className="w-3 h-3" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Strategy Details */}
        <section className="mb-12">
          <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl text-white">{selectedStrategy.name}</CardTitle>
                  <CardDescription className="text-base mt-2">
                    By {selectedStrategy.creator} &bull; {selectedStrategy.type}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/50">
                    {selectedStrategy.difficulty}
                  </Badge>
                  <Link
                    href={`/strategy/${selectedStrategy.slug}`}
                    className="inline-flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition bg-blue-500/10 px-3 py-1 rounded-lg"
                  >
                    Full guide <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-5 bg-slate-700/50">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="rules">Rules</TabsTrigger>
                  <TabsTrigger value="performance">Performance</TabsTrigger>
                  <TabsTrigger value="code">Pine Script</TabsTrigger>
                  <TabsTrigger value="download">Download</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4 mt-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-white mb-3">Key Metrics</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-slate-300">
                          <span>Win Rate:</span>
                          <span className="font-semibold text-green-400">{selectedStrategy.winRate}</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Avg Gain:</span>
                          <span className="font-semibold text-blue-400">{selectedStrategy.avgGain}</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Profit Factor:</span>
                          <span className="font-semibold text-purple-400">{selectedStrategy.profitFactor}</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span>Holding Period:</span>
                          <span className="font-semibold text-cyan-400">{selectedStrategy.holdingPeriod}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-3">Description</h4>
                      <p className="text-sm text-slate-300">{selectedStrategy.description}</p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="rules" className="space-y-4 mt-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-white mb-3">Entry Rules</h4>
                      <p className="text-sm text-slate-300">{selectedStrategy.entry}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-3">Exit Rules</h4>
                      <p className="text-sm text-slate-300">{selectedStrategy.exit}</p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6 mt-4">
                    <div>
                      <h4 className="font-semibold text-white mb-3">Take Profit</h4>
                      <p className="text-sm text-slate-300">{selectedStrategy.tp}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-3">Stop Loss</h4>
                      <p className="text-sm text-slate-300">{selectedStrategy.sl}</p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="performance" className="space-y-4 mt-6">
                  <div className="bg-slate-900/50 rounded-lg p-4">
                    <h4 className="font-semibold text-white mb-4">Performance Metrics</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-slate-300">Win Rate</span>
                          <span className="text-sm font-semibold text-green-400">{selectedStrategy.winRate}</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{ width: selectedStrategy.winRate }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-slate-300">Profit Factor</span>
                          <span className="text-sm font-semibold text-purple-400">{selectedStrategy.profitFactor}</span>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-slate-300">Average Gain</span>
                          <span className="text-sm font-semibold text-blue-400">{selectedStrategy.avgGain}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 mt-4">
                    All performance metrics based on 10+ years of backtested data on US stocks and ETFs.
                  </p>
                </TabsContent>

                <TabsContent value="code" className="space-y-4 mt-6">
                  <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50 overflow-x-auto">
                    <pre className="text-xs text-slate-300 font-mono">
{`//@version=5
strategy("${selectedStrategy.name} - TopTradingStrategy.com", overlay=true)

// Entry condition
entry_condition = [specific rules]

// Exit conditions
exit_condition = [specific rules]

// TP and SL levels
tp_level = strategy.position_avg_price * 1.02
sl_level = strategy.position_avg_price * 0.99

if entry_condition
    strategy.entry("Long", strategy.long)

if strategy.position_size > 0
    strategy.exit("Exit", "Long",
                  limit=tp_level,
                  stop=sl_level)`}
                    </pre>
                  </div>
                  <p className="text-sm text-slate-400">
                    Full Pine Script code with complete implementation available in the <Link href={`/strategy/${selectedStrategy.slug}`} className="text-blue-400 hover:text-blue-300 transition">detailed strategy guide</Link> and PDF download.
                  </p>
                </TabsContent>

                <TabsContent value="download" className="space-y-4 mt-6">
                  <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-lg p-6 border border-blue-500/20">
                    <div className="flex items-start gap-4">
                      <FileText className="w-8 h-8 text-blue-400 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-white mb-2">Complete Implementation Guide</h4>
                        <p className="text-slate-300 text-sm mb-4">
                          Download the comprehensive PDF guide for this strategy, including detailed implementation checklist, Pine Script code, backtesting guidelines, risk management rules, and trade journal template.
                        </p>
                        <div className="flex flex-wrap gap-3">
                          <a
                            href={selectedStrategy.pdfUrl}
                            download
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-2 px-4 rounded-lg transition-all"
                          >
                            <Download className="w-4 h-4" />
                            Download PDF Guide
                          </a>
                          <Link
                            href={`/strategy/${selectedStrategy.slug}`}
                            className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2 px-4 rounded-lg transition-all"
                          >
                            Read Full Guide Online <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </section>

        {/* Key Principles */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Key Principles for Successful Trading Strategies</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-lg text-white flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-400" />
                  Risk Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-slate-300">
                <p>&bull; Risk no more than 1-2% per trade</p>
                <p>&bull; Always use predetermined stops</p>
                <p>&bull; Define targets before entering</p>
                <p>&bull; Stop trading if drawdown exceeds 20%</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-lg text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-cyan-400" />
                  Backtesting Best Practices
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-slate-300">
                <p>&bull; Use high-quality adjusted data</p>
                <p>&bull; Account for slippage (0.1-0.2%)</p>
                <p>&bull; Include realistic commissions</p>
                <p>&bull; Test on out-of-sample data</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Explore More Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Trading Strategy Tools & Resources</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link href="/complete-guide" className="group">
              <Card className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-purple-500/30 hover:border-purple-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <h4 className="font-semibold text-white mb-1 group-hover:text-purple-400 transition">Complete Trading Guide</h4>
                  <p className="text-xs text-slate-400">Everything about trading strategies: backtesting, curve fitting, going live, risk, psychology — 50+ questions answered.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/strategy-quiz" className="group">
              <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/30 hover:border-blue-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <h4 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition">Find Your Strategy (Quiz)</h4>
                  <p className="text-xs text-slate-400">Answer 6 questions to get personalized strategy recommendations based on your trading profile.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/position-sizing-calculator" className="group">
              <Card className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <h4 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition">Position Sizing Calculator</h4>
                  <p className="text-xs text-slate-400">Calculate exactly how many shares to buy based on your account, risk tolerance, and stop loss.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/pine-script-tutorial" className="group">
              <Card className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <h4 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition">Pine Script Tutorial</h4>
                  <p className="text-xs text-slate-400">Learn to code trading strategies on TradingView from scratch. Includes copy-paste ready code.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/how-to-backtest" className="group">
              <Card className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <h4 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition">How to Backtest</h4>
                  <p className="text-xs text-slate-400">Complete 8-step guide to validating any trading strategy with historical data.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/glossary" className="group">
              <Card className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <h4 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition">Trading Glossary A-Z</h4>
                  <p className="text-xs text-slate-400">50+ essential trading terms defined with real strategy context and examples.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/top-traders" className="group">
              <Card className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <h4 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition">Top Traders of All Time</h4>
                  <p className="text-xs text-slate-400">10 legendary trader profiles with philosophies, achievements, and free resources.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/blog" className="group">
              <Card className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <h4 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition">Trading Blog</h4>
                  <p className="text-xs text-slate-400">Data-driven articles on strategy analysis, backtesting, and trading psychology.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/best-trading-journal" className="group">
              <Card className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <h4 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition">Best Trading Journal</h4>
                  <p className="text-xs text-slate-400">Free Excel template and complete guide to tracking your trades effectively.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/compare/day-trading-vs-swing-trading" className="group">
              <Card className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <h4 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition">Day Trading vs Swing Trading</h4>
                  <p className="text-xs text-slate-400">Side-by-side comparison to help you choose the right trading style.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/market-dashboard" className="group">
              <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/30 hover:border-blue-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <h4 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition">Live Market Dashboard</h4>
                  <p className="text-xs text-slate-400">S&P 500 heatmap, market movers, economic calendar, and technical analysis — all live.</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/market-scanner" className="group">
              <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/30 hover:border-green-500/50 transition h-full">
                <CardContent className="pt-5 pb-5">
                  <h4 className="font-semibold text-white mb-1 group-hover:text-green-400 transition">Daily Market Scanner</h4>
                  <p className="text-xs text-slate-400">Which S&P 100 stocks are triggering RSI(2), Bollinger Bands, and IBS signals today?</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mb-12 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-xl p-8 border border-blue-500/30 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Ready to Start Trading Profitably?</h2>
          <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
            Download the complete trading strategies master guide and start implementing these proven <strong>profitable trading strategies</strong> on TradingView today. All strategies include Pine Script code, detailed checklists, and backtesting results.
          </p>
          <a
            href={masterPdfUrl}
            download
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-3 px-8 rounded-lg transition-all"
          >
            <Download className="w-5 h-5" />
            Download Complete Guide
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
