import { useEffect } from "react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import SEOHead from "@/components/SEOHead";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import {
  BarChart3, Zap, Shield, Target, TrendingUp, Brain,
  CheckCircle, ArrowRight, Globe, Lock, Cpu, X,
  LineChart, Layers, Gauge, FlaskConical, Play,
  AlertTriangle, ChevronRight, Eye, RefreshCw, Search
} from "lucide-react";

function CompareRow({ feature, us, them }: { feature: string; us: boolean; them: boolean }) {
  return (
    <tr className="border-b border-slate-700/50 hover:bg-slate-800/30">
      <td className="p-3 md:p-4 text-slate-300 text-sm">{feature}</td>
      <td className="p-3 md:p-4 text-center">{us ? <CheckCircle className="w-5 h-5 text-emerald-400 mx-auto" /> : <X className="w-5 h-5 text-slate-600 mx-auto" />}</td>
      <td className="p-3 md:p-4 text-center">{them ? <CheckCircle className="w-5 h-5 text-slate-500 mx-auto" /> : <X className="w-5 h-5 text-slate-600 mx-auto" />}</td>
    </tr>
  );
}

export default function StrategyTesterLanding() {
  useEffect(() => {
    // Load LemonSqueezy overlay script
    if (!document.querySelector('script[src*="lemon.js"]')) {
      const script = document.createElement("script");
      script.src = "https://assets.lemonsqueezy.com/lemon.js";
      script.defer = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <>
      <SEOHead
        title="Strategy Tester — The Only Backtester That Matches TradingView Trade-for-Trade"
        description="176 out of 176 trades matched exactly. Zero discrepancy. Test your trading strategies with Monte Carlo simulation, walk-forward optimization, confidence scoring, curve-fit detection, and AI-powered analysis. Python-powered. TradingView-accurate."
        canonicalPath="/strategy-tester"
      />
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navigation />
        <main>

          {/* ═══════════════ HERO ═══════════════ */}
          <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-28 pb-12 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-medium mb-8">
              <Zap className="w-4 h-4" />
              We finally built a backtester that doesn't lie.
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-[1.1] tracking-tight">
              Your strategy deserves<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-400">
                a test it can trust.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Strategy Tester shows you the <strong className="text-slate-200">truth</strong> behind your trading strategy.
              Not the version that looks good on a chart. The version that
              tells you whether to risk your money — or walk away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
              <a href="https://strategytester.lemonsqueezy.com/checkout/buy/34983d31-af2c-4ec1-8ddb-e85571be3405?embed=1" className="lemonsqueezy-button px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-lg transition-all hover:shadow-lg hover:shadow-emerald-500/20 flex items-center gap-2 mx-auto no-underline">
                  Buy Strategy Tester
                  <ArrowRight className="w-5 h-5" />
              </a>
              <Link href="/strategy-tester/demo">
                <button className="px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl text-lg transition-all border border-slate-700 flex items-center gap-2 mx-auto">
                  Try Free Demo
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>
            <p className="text-sm text-slate-500">Try the demo free — no signup needed. Buy to unlock the full product.</p>
          </section>

          {/* ═══════════════ PROOF BAR ═══════════════ */}
          <section className="max-w-4xl mx-auto px-4 py-10">
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 md:p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-white">176<span className="text-emerald-400">/176</span></div>
                  <div className="text-sm text-slate-400 mt-1">Trades matched exactly</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-white">0<span className="text-emerald-400">%</span></div>
                  <div className="text-sm text-slate-400 mt-1">Discrepancy vs TradingView</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-white">50<span className="text-blue-400">+</span></div>
                  <div className="text-sm text-slate-400 mt-1">Technical indicators</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-white">37<span className="text-blue-400">K</span></div>
                  <div className="text-sm text-slate-400 mt-1">Bars processed per second</div>
                </div>
              </div>
            </div>
          </section>

          {/* ═══════════════ THE PROBLEM ═══════════════ */}
          <section className="max-w-4xl mx-auto px-4 py-16 md:py-24">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                Your backtest says +40%.<br />
                <span className="text-red-400">Reality says -5%.</span>
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed mb-6">
                We've all been there. You spend hours crafting the perfect strategy on TradingView.
                The backtest looks incredible. You go live.
                Then the losses start.
              </p>
              <p className="text-lg text-slate-400 leading-relaxed mb-6">
                It's not your strategy. <strong className="text-slate-200">It's your backtest.</strong>
              </p>
              <p className="text-lg text-slate-400 leading-relaxed mb-8">
                TradingView users report up to <strong className="text-red-400">40% discrepancy</strong> between
                backtest and live results. The fills are unrealistic. The execution model is simplified.
                And the Strategy Tester tab doesn't tell you <em>why</em> your strategy works — or whether
                it's just curve-fit to historical data.
              </p>
              <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-6">
                <p className="text-emerald-400 font-medium text-lg">
                  "What if your backtest matched TradingView exactly — and then told you
                  whether you should actually trust those results?"
                </p>
              </div>
            </div>
          </section>

          {/* ═══════════════ THE SOLUTION ═══════════════ */}
          <section className="max-w-4xl mx-auto px-4 py-16">
            <div className="text-center mb-16">
              <p className="text-blue-400 font-medium text-sm uppercase tracking-wider mb-3">Introducing</p>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Strategy Tester</h2>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                The only backtesting engine that matches TradingView <strong className="text-slate-200">trade-for-trade</strong> — then goes
                five steps further to tell you if you should actually trust the results.
              </p>
            </div>
          </section>

          {/* ═══════════════ FEATURE STORIES ═══════════════ */}

          {/* Feature 1: Accuracy */}
          <section className="max-w-5xl mx-auto px-4 py-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-medium mb-4">
                  <Target className="w-3 h-3" />
                  Accuracy
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  TradingView talks.<br />We match — exactly.
                </h3>
                <p className="text-slate-400 leading-relaxed mb-4">
                  Same-bar exits at close. Trailing stops that ratchet correctly. Gap-open fills.
                  Direction-aware tick rounding. Intrabar assumption modeling.
                </p>
                <p className="text-slate-400 leading-relaxed">
                  We didn't approximate TradingView's execution model. We <strong className="text-slate-200">replicated it</strong>.
                  176 trades tested against TradingView's output. <strong className="text-emerald-400">Every single one matched.</strong>
                </p>
              </div>
              <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                <div className="text-sm text-slate-500 mb-3 font-medium">Verification Results</div>
                <div className="space-y-3">
                  {[
                    ["Net Profit", "$23,622.38", "$23,622.38"],
                    ["Win Rate", "56.45%", "56.45%"],
                    ["Profit Factor", "1.847", "1.847"],
                    ["Max Drawdown", "8.23%", "8.23%"],
                    ["Sharpe Ratio", "1.204", "1.204"],
                  ].map(([metric, tv, st]) => (
                    <div key={metric} className="flex items-center justify-between bg-slate-900/50 rounded-lg px-4 py-2.5">
                      <span className="text-slate-400 text-sm">{metric}</span>
                      <div className="flex gap-4 text-sm">
                        <span className="text-slate-500">TV: {tv}</span>
                        <span className="text-emerald-400 font-medium">ST: {st}</span>
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Feature 2: Beyond Backtesting */}
          <section className="max-w-5xl mx-auto px-4 py-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                <div className="text-sm text-slate-500 mb-3 font-medium">Confidence Report</div>
                <div className="mb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-3xl font-bold text-emerald-400">78</span>
                    <span className="text-slate-400 text-sm">/100 — Grade B</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2.5">
                    <div className="bg-emerald-400 h-2.5 rounded-full" style={{width: "78%"}}></div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    ["Trade Count", 95, "312 trades"],
                    ["Profit Distribution", 70, "Well spread"],
                    ["Monte Carlo P(profit)", 85, "85% of simulations"],
                    ["Edge per Trade", 60, "0.12% expectancy"],
                    ["Curve-Fit Risk", 80, "Low risk"],
                  ].map(([label, score, detail]) => (
                    <div key={label as string} className="flex items-center gap-3">
                      <div className="w-24 text-slate-400 text-xs">{label as string}</div>
                      <div className="flex-1 bg-slate-700 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full ${(score as number) >= 70 ? "bg-emerald-400" : (score as number) >= 40 ? "bg-yellow-400" : "bg-red-400"}`}
                          style={{width: `${score}%`}}
                        ></div>
                      </div>
                      <div className="text-slate-500 text-xs w-28 text-right">{detail as string}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-medium mb-4">
                  <Shield className="w-3 h-3" />
                  Trust
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  A backtest without validation<br />is just a pretty chart.
                </h3>
                <p className="text-slate-400 leading-relaxed mb-4">
                  Knowing your strategy returned +40% is nice. Knowing <strong className="text-slate-200">whether that +40% is real</strong> is
                  everything. Strategy Tester doesn't just run your backtest — it interrogates it.
                </p>
                <ul className="space-y-3 text-slate-400">
                  <li className="flex gap-2"><Gauge className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" /> <span><strong className="text-slate-200">Confidence Score</strong> — a 0-100 grade combining 6 signals of backtest reliability</span></li>
                  <li className="flex gap-2"><FlaskConical className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" /> <span><strong className="text-slate-200">Monte Carlo</strong> — reshuffle your trades 1,000 times to find your real P(profit)</span></li>
                  <li className="flex gap-2"><Shield className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" /> <span><strong className="text-slate-200">Curve-Fit Detection</strong> — 6 statistical tests that catch overfitting before your money does</span></li>
                </ul>
              </div>
            </div>
          </section>

          {/* Feature 3: Walk-Forward */}
          <section className="max-w-5xl mx-auto px-4 py-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-xs font-medium mb-4">
                  <Layers className="w-3 h-3" />
                  Validation
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Decisions backed by data beat<br />decisions backed by hope.
                </h3>
                <p className="text-slate-400 leading-relaxed mb-4">
                  <strong className="text-slate-200">Walk-forward optimization</strong> is what separates retail traders from institutional ones.
                  Optimize on the past. Test on unseen data. Repeat across rolling windows. If your strategy
                  survives — it's real. If it doesn't — better to know now than after you've lost money.
                </p>
                <p className="text-slate-400 leading-relaxed">
                  <strong className="text-slate-200">Regime analysis</strong> goes even further. Your strategy might crush it in trending markets
                  but bleed in choppy ones. We auto-segment your results by market condition so you know
                  exactly <em>when</em> to trade and when to sit on your hands.
                </p>
              </div>
              <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                <div className="text-sm text-slate-500 mb-3 font-medium">Regime Analysis</div>
                <div className="space-y-2">
                  {[
                    ["Trending Up", "44.8%", "+$3,200", "PF 1.34", true],
                    ["Trending Down", "36.1%", "-$1,800", "PF 0.72", false],
                    ["Ranging", "17.3%", "+$890", "PF 1.13", true],
                    ["High Volatility", "1.8%", "-$450", "PF 0.45", false],
                  ].map(([regime, pct, pnl, pf, profitable]) => (
                    <div key={regime as string} className="flex items-center justify-between bg-slate-900/50 rounded-lg px-4 py-2.5 text-sm">
                      <span className="text-slate-300 font-medium">{regime as string}</span>
                      <span className="text-slate-500">{pct as string}</span>
                      <span className={profitable ? "text-emerald-400" : "text-red-400"}>{pnl as string}</span>
                      <span className="text-slate-500">{pf as string}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-3">Insight: Skip "High Volatility" to improve P&L by ~$450</p>
              </div>
            </div>
          </section>

          {/* Feature 4: PineScript + AI */}
          <section className="max-w-5xl mx-auto px-4 py-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                <div className="text-sm text-slate-500 mb-2 font-medium">AI Strategy Assistant</div>
                <div className="bg-slate-900/80 rounded-lg p-4 mb-3">
                  <p className="text-blue-400 text-sm mb-2">You: "Why is my win rate so low on TSLA?"</p>
                  <p className="text-slate-300 text-sm">
                    AI: "Your RSI(2) threshold of 10 is too tight for TSLA's volatility.
                    On high-beta stocks, try RSI &lt; 15 and add an ATR filter to avoid
                    entries during earnings gaps. Here's the code..."
                  </p>
                </div>
                <div className="flex gap-2 text-xs text-slate-500">
                  <span className="px-2 py-1 bg-slate-700/50 rounded">Claude</span>
                  <span className="px-2 py-1 bg-slate-700/50 rounded">GPT-4</span>
                  <span className="px-2 py-1 bg-slate-700/50 rounded">Gemini</span>
                  <span className="text-slate-600 py-1">— Bring your own key</span>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400 text-xs font-medium mb-4">
                  <Brain className="w-3 h-3" />
                  Intelligence
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Your TradingView strategy.<br />Our engine. AI's brain.
                </h3>
                <p className="text-slate-400 leading-relaxed mb-4">
                  Upload your PineScript file — we'll translate it automatically for simple strategies,
                  or use AI for complex ones. <strong className="text-slate-200">Every TradingView strategy, running in Python.</strong>
                </p>
                <p className="text-slate-400 leading-relaxed">
                  Then ask AI anything about your results. <em>"How do I improve this Sharpe ratio?"</em>
                  <em>"Is this curve-fit?"</em> <em>"What stop-loss should I use?"</em>
                  Specific answers with actual code you can use.
                </p>
              </div>
            </div>
          </section>

          {/* ═══════════════ MORE FEATURES ═══════════════ */}
          <section className="max-w-5xl mx-auto px-4 py-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 text-center">And there's so much more.</h2>
            <p className="text-slate-400 text-center mb-10 max-w-xl mx-auto">Every feature TradingView's Strategy Tester has — plus everything it's missing.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { icon: Globe, title: "Multi-Symbol Testing", desc: "Test one strategy across 50+ stocks at once. Click any symbol to drill into its chart." },
                { icon: LineChart, title: "TradingView Charts", desc: "Interactive candlesticks with trade markers, indicator overlays, equity curve, and bar replay." },
                { icon: Play, title: "Bar Replay", desc: "Go back to any date and watch your strategy execute bar by bar. Keyboard shortcuts included." },
                { icon: Search, title: "Parameter Optimizer", desc: "Grid search across parameter ranges. Multi-stock aggregate. Find what actually works." },
                { icon: RefreshCw, title: "Buy & Hold Benchmark", desc: "Every backtest compared against buy-and-hold. Your strategy's alpha, calculated automatically." },
                { icon: Eye, title: "50+ Indicators", desc: "EMA, RSI, MACD, Supertrend, Bollinger, ATR, ADX, CCI, Stochastic — all matching TradingView." },
                { icon: Lock, title: "Runs 100% Offline", desc: "Your strategies never leave your machine. No cloud. No data sharing. No subscriptions." },
                { icon: Cpu, title: "Python API", desc: "Full programmatic access. Import engine, write strategy, run backtest — 3 lines of code." },
                { icon: Zap, title: "37,000 Bars/Second", desc: "3+ years of 15-minute data backtested in under a second. Progress bar for longer runs." },
              ].map((f) => (
                <div key={f.title} className="bg-slate-800/30 border border-slate-700/30 rounded-xl p-5 hover:border-slate-600/50 transition-colors">
                  <f.icon className="w-6 h-6 text-blue-400 mb-2.5" />
                  <h3 className="text-white font-semibold text-sm mb-1.5">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ═══════════════ COMPARISON TABLE ═══════════════ */}
          <section className="max-w-4xl mx-auto px-4 py-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 text-center">
              TradingView gets you started.<br />Strategy Tester gets you confident.
            </h2>
            <p className="text-slate-400 text-center mb-8">We're not replacing TradingView. We're completing it.</p>
            <Card className="bg-slate-800/30 border-slate-700 overflow-hidden rounded-xl">
              <CardContent className="p-0">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-700 bg-slate-800/50">
                      <th className="text-left p-4 text-slate-400">Feature</th>
                      <th className="text-center p-4 text-emerald-400 font-bold">Strategy Tester</th>
                      <th className="text-center p-4 text-slate-500">TradingView</th>
                    </tr>
                  </thead>
                  <tbody>
                    <CompareRow feature="TradingView-accurate execution" us={true} them={true} />
                    <CompareRow feature="Multi-symbol backtesting" us={true} them={false} />
                    <CompareRow feature="Monte Carlo simulation" us={true} them={false} />
                    <CompareRow feature="Walk-forward optimization" us={true} them={false} />
                    <CompareRow feature="Backtest confidence scoring" us={true} them={false} />
                    <CompareRow feature="Curve-fit / overfitting detection" us={true} them={false} />
                    <CompareRow feature="Regime-aware analysis" us={true} them={false} />
                    <CompareRow feature="AI strategy assistant (Claude/GPT/Gemini)" us={true} them={false} />
                    <CompareRow feature="Python API for custom analysis" us={true} them={false} />
                    <CompareRow feature="Bar replay with keyboard shortcuts" us={true} them={true} />
                    <CompareRow feature="PineScript strategy support" us={true} them={true} />
                    <CompareRow feature="Interactive TradingView charts" us={true} them={true} />
                    <CompareRow feature="Runs offline (your strategies stay private)" us={true} them={false} />
                    <CompareRow feature="One-time purchase — no monthly subscription" us={true} them={false} />
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </section>

          {/* ═══════════════ FOUNDER NOTE ═══════════════ */}
          <section className="max-w-3xl mx-auto px-4 py-16">
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-8 md:p-10">
              <h3 className="text-xl font-bold text-white mb-4">Why I built this.</h3>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  I spent months building a strategy on TradingView. The backtest looked amazing — 1.8 profit factor,
                  56% win rate, beautiful equity curve. I went live. Within two weeks, the results were nothing
                  like the backtest.
                </p>
                <p>
                  So I did what any engineer would do: I rebuilt TradingView's execution model in Python,
                  bar by bar, until <strong className="text-slate-200">every single trade matched exactly</strong>.
                  176 trades. Zero discrepancy. Then I kept going — adding the analysis tools I wished existed.
                </p>
                <p>
                  Monte Carlo simulation to know my real odds. Walk-forward optimization to catch overfitting.
                  Confidence scoring to quantify how much I should trust a backtest. Regime analysis to know
                  <em> when</em> my strategy actually works.
                </p>
                <p className="text-slate-300">
                  Now I use it every day. And I think you should too.
                </p>
              </div>
            </div>
          </section>

          {/* ═══════════════ FINAL CTA ═══════════════ */}
          <section className="max-w-4xl mx-auto px-4 py-16 md:py-24 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Stop guessing. Start knowing.
            </h2>
            <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto leading-relaxed">
              Try the free demo with any stock ticker. When you're ready,
              buy the full product — unlimited strategies, advanced analysis,
              runs on your machine.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://strategytester.lemonsqueezy.com/checkout/buy/34983d31-af2c-4ec1-8ddb-e85571be3405?embed=1" className="lemonsqueezy-button px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xl transition-all hover:shadow-lg hover:shadow-emerald-500/20 flex items-center gap-3 mx-auto no-underline">
                  Buy Strategy Tester
                  <ArrowRight className="w-6 h-6" />
              </a>
              <Link href="/strategy-tester/demo">
                <button className="px-10 py-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-xl transition-all border border-slate-700 flex items-center gap-3 mx-auto">
                  Try Free Demo
                  <ArrowRight className="w-6 h-6" />
                </button>
              </Link>
            </div>
            <p className="text-sm text-slate-500 mt-4">
              Free demo • 5 strategies • Any US stock • No signup needed
            </p>
          </section>

        </main>
        <Footer />
      </div>
    </>
  );
}
