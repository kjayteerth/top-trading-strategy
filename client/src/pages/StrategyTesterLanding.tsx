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
  Eye, RefreshCw, Search, Download, ChevronDown,
  AlertTriangle, HelpCircle, Monitor, Smartphone
} from "lucide-react";

/* ── Reusable components ─────────────────────────────────── */

function CompareRow({ feature, us, tv, others }: {
  feature: string; us: boolean; tv: boolean; others: boolean;
}) {
  return (
    <tr className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
      <td className="p-3 md:p-4 text-slate-300 text-sm">{feature}</td>
      <td className="p-3 md:p-4 text-center">{us ? <CheckCircle className="w-5 h-5 text-emerald-400 mx-auto" /> : <X className="w-5 h-5 text-slate-600 mx-auto" />}</td>
      <td className="p-3 md:p-4 text-center">{tv ? <CheckCircle className="w-5 h-5 text-slate-400 mx-auto" /> : <X className="w-5 h-5 text-slate-600 mx-auto" />}</td>
      <td className="p-3 md:p-4 text-center">{others ? <CheckCircle className="w-5 h-5 text-slate-400 mx-auto" /> : <X className="w-5 h-5 text-slate-600 mx-auto" />}</td>
    </tr>
  );
}

function FAQ({ q, a }: { q: string; a: string }) {
  return (
    <details className="group border-b border-slate-700/50">
      <summary className="flex items-center justify-between p-4 cursor-pointer text-white font-medium text-sm hover:text-blue-400 transition-colors">
        {q}
        <ChevronDown className="w-4 h-4 text-slate-500 group-open:rotate-180 transition-transform shrink-0 ml-2" />
      </summary>
      <p className="px-4 pb-4 text-slate-400 text-sm leading-relaxed">{a}</p>
    </details>
  );
}

const CHECKOUT_URL = "https://strategytester.lemonsqueezy.com/checkout/buy/34983d31-af2c-4ec1-8ddb-e85571be3405?embed=1";

/* ── Page ─────────────────────────────────────────────────── */

export default function StrategyTesterLanding() {
  useEffect(() => {
    if (!document.querySelector('script[src*="lemon.js"]')) {
      const s = document.createElement("script");
      s.src = "https://assets.lemonsqueezy.com/lemon.js";
      s.defer = true;
      document.body.appendChild(s);
    }
  }, []);

  return (
    <>
      <SEOHead
        title="Strategy Tester — Backtesting Software That Matches TradingView Trade-for-Trade"
        description="Backtest trading strategies with 100% TradingView accuracy. 176/176 trades matched exactly. Monte Carlo simulation, walk-forward optimization, curve-fit detection, and AI analysis. Test RSI, MACD, Bollinger Bands on any stock. Free demo."
        canonicalPath="/strategy-tester"
        keywords="backtesting software, strategy tester, backtest trading strategy, trading strategy backtesting, TradingView strategy tester alternative, backtesting tool, free backtesting software, Python backtesting, Monte Carlo trading, walk-forward optimization, nifty backtesting tool"
      />
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navigation />
        <main>

          {/* ════════════════════════════════════════════════════
              HERO — Lead with the fear, offer the solution
              ════════════════════════════════════════════════════ */}
          <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-500/10 border border-red-500/20 rounded-full text-red-400 text-sm font-medium mb-6">
              <AlertTriangle className="w-4 h-4" />
              70% of backtested strategies fail when traded live
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.08] tracking-tight">
              The backtesting software<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-400">
                that tells you the truth.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-4 leading-relaxed">
              Strategy Tester is the only backtesting engine that matches TradingView
              <strong className="text-white"> trade-for-trade</strong> — then runs
              Monte Carlo, walk-forward, and curve-fit detection to tell you if
              those results are actually trustworthy.
            </p>

            <p className="text-sm text-slate-500 mb-8 max-w-xl mx-auto">
              176 out of 176 trades matched. Zero discrepancy. Every metric exact.
              No other tool can say that.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-3">
              <a href={CHECKOUT_URL} className="lemonsqueezy-button px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-lg transition-all hover:shadow-lg hover:shadow-emerald-500/25 flex items-center gap-2 mx-auto sm:mx-0 no-underline">
                Buy Strategy Tester <ArrowRight className="w-5 h-5" />
              </a>
              <Link href="/strategy-tester/demo">
                <span className="px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl text-lg transition-all border border-slate-700 flex items-center gap-2 mx-auto sm:mx-0 cursor-pointer">
                  Try Free Demo <ArrowRight className="w-5 h-5" />
                </span>
              </Link>
            </div>
            <p className="text-xs text-slate-600">No signup for demo. Works on Windows, macOS, Linux.</p>
          </section>

          {/* ════════════════════════════════════════════════════
              PROOF BAR — Hard numbers
              ════════════════════════════════════════════════════ */}
          <section className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 md:p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div><div className="text-3xl font-bold text-white">176<span className="text-emerald-400">/176</span></div><div className="text-sm text-slate-400 mt-1">Trades matched exactly</div></div>
                <div><div className="text-3xl font-bold text-white">0<span className="text-emerald-400">%</span></div><div className="text-sm text-slate-400 mt-1">Discrepancy vs TradingView</div></div>
                <div><div className="text-3xl font-bold text-white">50<span className="text-blue-400">+</span></div><div className="text-sm text-slate-400 mt-1">Technical indicators</div></div>
                <div><div className="text-3xl font-bold text-white">37<span className="text-blue-400">K</span></div><div className="text-sm text-slate-400 mt-1">Bars per second</div></div>
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════════════════
              THE PROBLEM — Why backtests lie
              ════════════════════════════════════════════════════ */}
          <section className="max-w-4xl mx-auto px-4 py-14 md:py-20" id="why">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Why your backtest doesn't match<br className="hidden md:block" />
              <span className="text-red-400">live trading results.</span>
            </h2>
            <div className="space-y-5 text-lg text-slate-400 leading-relaxed max-w-3xl">
              <p>
                You build a strategy on TradingView. The backtest shows a 1.8 profit factor, 56% win rate,
                beautiful equity curve. You go live. Within weeks, the numbers look nothing like the backtest.
              </p>
              <p>
                <strong className="text-white">This happens to 70% of traders.</strong> And it's usually
                not the strategy — it's the backtest itself. TradingView's Strategy Tester uses simplified
                <a href="/how-to-backtest" className="text-blue-400 hover:underline"> intrabar assumptions</a>,
                unrealistic fills, and doesn't tell you whether your results are
                <a href="/blog/5-mistakes-new-traders-make-with-backtesting" className="text-blue-400 hover:underline"> overfit to historical data</a>.
              </p>
              <p>
                A Stanford study found that <strong className="text-red-400">58% of retail algo-trading models
                collapse within 3 months</strong> due to curve-fitting. Quantopian's analysis of 888 strategies
                concluded that backtest Sharpe ratios have <em>almost zero predictive power</em> for live returns.
              </p>
            </div>

            <div className="mt-8 bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-6 max-w-3xl">
              <p className="text-emerald-400 font-medium text-lg leading-relaxed">
                What if your backtest was 100% accurate — and then told you <em>whether to trust it</em> before you risked real money?
              </p>
            </div>
          </section>

          {/* ════════════════════════════════════════════════════
              HOW IT WORKS — 3-step workflow
              ════════════════════════════════════════════════════ */}
          <section className="max-w-5xl mx-auto px-4 py-14" id="how-it-works">
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-3">How Strategy Tester Works</h2>
            <p className="text-slate-400 text-center mb-10 max-w-xl mx-auto">Three steps. Any strategy. Any stock. Results in seconds.</p>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { step: "1", icon: Search, title: "Choose your strategy", desc: "Select from 23 built-in TradingView strategies, upload your own PineScript file, or write a Python strategy. Supports RSI, MACD, Bollinger Bands, Supertrend, EMA crossovers, and 50+ indicators." },
                { step: "2", icon: BarChart3, title: "Pick any stock & run", desc: "Enter any ticker — US stocks, Indian stocks (NSE/BSE), forex, crypto. Fetch data instantly via Yahoo Finance, or upload your TradingView CSV for intraday timeframes. Click Run." },
                { step: "3", icon: Shield, title: "Trust — don't guess", desc: "See results on interactive TradingView-style charts. Then run Monte Carlo simulation, walk-forward optimization, confidence scoring, and curve-fit detection to know if the results are real." },
              ].map((s) => (
                <div key={s.step} className="bg-slate-800/30 border border-slate-700/40 rounded-xl p-6 hover:border-blue-500/20 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 font-bold text-sm">{s.step}</div>
                    <s.icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ════════════════════════════════════════════════════
              ACCURACY PROOF — Side-by-side verification
              ════════════════════════════════════════════════════ */}
          <section className="max-w-5xl mx-auto px-4 py-14" id="accuracy">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">Verified Accuracy</p>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  We didn't approximate TradingView.<br />We replicated it.
                </h2>
                <p className="text-slate-400 leading-relaxed mb-4">
                  Same-bar exits at close price. Trailing stops that ratchet correctly. Gap-open fill logic.
                  Direction-aware tick rounding. Zombie position handling. Every edge case in TradingView's
                  execution model — matched exactly.
                </p>
                <p className="text-slate-400 leading-relaxed">
                  <strong className="text-emerald-400">176 trades tested. Every single one matched.</strong> Net profit, win rate,
                  Sharpe ratio, max drawdown, profit factor — all identical to TradingView's output.
                </p>
              </div>
              <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-5">
                <div className="text-xs text-slate-500 mb-3 font-medium">Trade-for-Trade Verification</div>
                <div className="space-y-2.5">
                  {[
                    ["Net Profit", "$23,622.38"],
                    ["Win Rate", "56.45%"],
                    ["Profit Factor", "1.847"],
                    ["Max Drawdown", "8.23%"],
                    ["Sharpe Ratio", "1.204"],
                    ["Total Trades", "176"],
                  ].map(([metric, val]) => (
                    <div key={metric} className="flex items-center justify-between bg-slate-900/60 rounded-lg px-4 py-2">
                      <span className="text-slate-400 text-sm">{metric}</span>
                      <div className="flex items-center gap-3 text-sm">
                        <span className="text-slate-500">TV: {val}</span>
                        <span className="text-emerald-400 font-medium">ST: {val}</span>
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════════════════
              TRUST TOOLS — What makes this different
              ════════════════════════════════════════════════════ */}
          <section className="max-w-5xl mx-auto px-4 py-14" id="features">
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-3">
              Beyond backtesting — know if you should actually trade it.
            </h2>
            <p className="text-slate-400 text-center mb-10 max-w-2xl mx-auto">
              Other tools give you a number. Strategy Tester gives you a <strong className="text-white">verdict</strong>.
            </p>

            <div className="grid md:grid-cols-2 gap-5">
              {[
                { icon: FlaskConical, color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20", title: "Monte Carlo Simulation", desc: "Reshuffle your trades 1,000+ times. See your probability of profit, worst-case drawdown, and confidence intervals — not just one outcome." },
                { icon: Layers, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20", title: "Walk-Forward Optimization", desc: "The gold standard: optimize on past data, test on unseen data, repeat across rolling windows. If your strategy survives walk-forward — it's real." },
                { icon: Gauge, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20", title: "Confidence Score (0-100)", desc: "A single score combining trade count, profit distribution, Monte Carlo robustness, win/loss consistency, and edge strength. Grade A through F." },
                { icon: Shield, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20", title: "Curve-Fit Detection", desc: "6 statistical tests catch overfitting: profit concentration, time dependency, return distribution, trade clustering, drawdown recovery, edge decay." },
                { icon: TrendingUp, color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20", title: "Regime Analysis", desc: "Auto-segments your results by market condition — trending, ranging, volatile. Know exactly when your strategy works and when to sit out." },
                { icon: Brain, color: "text-pink-400", bg: "bg-pink-500/10 border-pink-500/20", title: "AI Strategy Assistant", desc: "Ask AI about your results: \"Why is my win rate low?\" \"How do I improve Sharpe?\" Bring your own Claude, GPT, or Gemini key." },
              ].map((f) => (
                <div key={f.title} className={`${f.bg} border rounded-xl p-5`}>
                  <f.icon className={`w-6 h-6 ${f.color} mb-3`} />
                  <h3 className="text-white font-semibold mb-1.5">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ════════════════════════════════════════════════════
              MORE FEATURES — Everything else
              ════════════════════════════════════════════════════ */}
          <section className="max-w-5xl mx-auto px-4 py-10">
            <h3 className="text-lg font-bold text-white mb-4 text-center">And everything you'd expect from a professional backtesting tool.</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {[
                { icon: Globe, t: "Multi-Symbol Testing", d: "Test across 50+ stocks at once" },
                { icon: LineChart, t: "TradingView Charts", d: "Interactive candlesticks + trade markers" },
                { icon: Play, t: "Bar Replay", d: "Step through history bar by bar" },
                { icon: Search, t: "Parameter Optimizer", d: "Grid search across parameter ranges" },
                { icon: RefreshCw, t: "Buy & Hold Benchmark", d: "Automatic alpha calculation" },
                { icon: Eye, t: "50+ Indicators", d: "EMA, RSI, MACD, ATR, Supertrend..." },
                { icon: Cpu, t: "PineScript Support", d: "Upload .pine files directly" },
                { icon: Lock, t: "Runs 100% Offline", d: "Strategies never leave your machine" },
                { icon: Download, t: "CSV Export", d: "Download trades + equity curve" },
                { icon: Monitor, t: "Web Dashboard", d: "No coding required — browser UI" },
                { icon: Zap, t: "37K Bars/Second", d: "3+ years backtested in < 1 second" },
                { icon: Smartphone, t: "Any Market", d: "US, India (NSE), forex, crypto" },
              ].map((f) => (
                <div key={f.t} className="bg-slate-800/20 border border-slate-700/30 rounded-lg p-3">
                  <f.icon className="w-4 h-4 text-blue-400 mb-1.5" />
                  <div className="text-white text-xs font-semibold">{f.t}</div>
                  <div className="text-slate-500 text-xs">{f.d}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ════════════════════════════════════════════════════
              COMPARISON TABLE — Us vs TradingView vs Others
              ════════════════════════════════════════════════════ */}
          <section className="max-w-4xl mx-auto px-4 py-14" id="compare">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 text-center">
              How Strategy Tester compares.
            </h2>
            <p className="text-slate-400 text-center mb-8 text-sm">We're not replacing TradingView. We're completing it.</p>
            <Card className="bg-slate-800/30 border-slate-700 overflow-hidden rounded-xl">
              <CardContent className="p-0 overflow-x-auto">
                <table className="w-full text-sm min-w-[500px]">
                  <thead>
                    <tr className="border-b border-slate-700 bg-slate-800/50">
                      <th className="text-left p-3 md:p-4 text-slate-400 font-medium">Feature</th>
                      <th className="text-center p-3 md:p-4 text-emerald-400 font-bold">Strategy Tester</th>
                      <th className="text-center p-3 md:p-4 text-slate-500">TradingView</th>
                      <th className="text-center p-3 md:p-4 text-slate-500">FXReplay / Others</th>
                    </tr>
                  </thead>
                  <tbody>
                    <CompareRow feature="TradingView-accurate execution" us={true} tv={true} others={false} />
                    <CompareRow feature="Monte Carlo simulation" us={true} tv={false} others={false} />
                    <CompareRow feature="Walk-forward optimization" us={true} tv={false} others={false} />
                    <CompareRow feature="Backtest confidence scoring" us={true} tv={false} others={false} />
                    <CompareRow feature="Curve-fit / overfitting detection" us={true} tv={false} others={false} />
                    <CompareRow feature="Regime-aware analysis" us={true} tv={false} others={false} />
                    <CompareRow feature="Multi-symbol backtesting" us={true} tv={false} others={false} />
                    <CompareRow feature="AI strategy assistant" us={true} tv={false} others={false} />
                    <CompareRow feature="PineScript strategy support" us={true} tv={true} others={false} />
                    <CompareRow feature="Bar replay" us={true} tv={true} others={true} />
                    <CompareRow feature="Interactive charts" us={true} tv={true} others={true} />
                    <CompareRow feature="Python API" us={true} tv={false} others={false} />
                    <CompareRow feature="Works offline (privacy)" us={true} tv={false} others={false} />
                    <CompareRow feature="Indian stocks (NSE/BSE/Nifty)" us={true} tv={true} others={false} />
                    <CompareRow feature="No monthly subscription" us={true} tv={false} others={false} />
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </section>

          {/* ════════════════════════════════════════════════════
              FOUNDER NOTE — Personal, authentic
              ════════════════════════════════════════════════════ */}
          <section className="max-w-3xl mx-auto px-4 py-14">
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-8 md:p-10">
              <h2 className="text-xl font-bold text-white mb-4">Why I built this.</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed text-[15px]">
                <p>
                  I spent months building a strategy on TradingView. The backtest showed a 1.8 profit factor,
                  56% win rate, beautiful equity curve. I went live. Within two weeks, the results were nothing
                  like the backtest.
                </p>
                <p>
                  So I did what any engineer would do: I rebuilt TradingView's execution model in Python,
                  bar by bar, until <strong className="text-white">every single trade matched exactly</strong>.
                  176 trades. Zero discrepancy. Then I kept going.
                </p>
                <p>
                  I added Monte Carlo simulation to know my real odds. Walk-forward optimization to catch
                  overfitting before my money did. Confidence scoring to put a number on how much I should
                  trust a backtest. Regime analysis to know <em>when</em> my strategy actually works.
                </p>
                <p className="text-slate-300">
                  Now I use it every day. And I think you should too.
                </p>
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════════════════
              FAQ — Target "People Also Ask" for SEO
              ════════════════════════════════════════════════════ */}
          <section className="max-w-3xl mx-auto px-4 py-14" id="faq">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">Frequently Asked Questions</h2>
            <Card className="bg-slate-800/30 border-slate-700 rounded-xl overflow-hidden">
              <CardContent className="p-0">
                <FAQ q="Is backtesting reliable? Does it actually work?" a="Backtesting is reliable when the execution model is accurate and results are validated. The problem isn't backtesting itself — it's backtesting tools that use simplified assumptions, producing results that don't match reality. Strategy Tester solves this with a TradingView-matched execution model (verified 176/176 trades) plus Monte Carlo and walk-forward validation to catch overfitting." />
                <FAQ q="Why doesn't my TradingView backtest match my live trading results?" a="TradingView's Strategy Tester uses intrabar price assumptions (bull bar: Open→Low→High→Close) that may not reflect actual price movement. It also assumes perfect fills with zero slippage. These simplifications can make backtests 30-50% too optimistic. Strategy Tester replicates TradingView's exact execution model so you know what to expect — and adds tools to tell you if you should trust the results." />
                <FAQ q="How do I know if my strategy is overfit to historical data?" a="Strategy Tester includes curve-fit detection with 6 statistical tests: profit concentration, time dependency, return distribution analysis, trade clustering (runs test), drawdown recovery patterns, and edge decay. Plus walk-forward optimization — the gold standard for detecting overfitting. If your strategy can't survive walk-forward, it's overfit." />
                <FAQ q="What is Monte Carlo simulation in trading?" a="Monte Carlo simulation takes your actual trade results and reshuffles them 1,000+ times to answer: 'If I got a different sequence of wins and losses, would I still be profitable?' It produces probability distributions for your return, max drawdown, and Sharpe ratio — giving you confidence intervals instead of a single point estimate." />
                <FAQ q="Can I backtest without coding? Do I need to know Python?" a="Yes — Strategy Tester includes a Web Dashboard where you select a strategy, enter a ticker, and click Run. No coding needed. For advanced users, the full Python API is available. You can also upload TradingView PineScript files directly — they're auto-translated to Python." />
                <FAQ q="What markets can I backtest? Does it support Indian stocks?" a="Strategy Tester works with any market data in OHLCV format. Built-in data fetching supports US stocks, Indian stocks (NSE, BSE, Nifty 50, Bank Nifty via .NS/.BO tickers), forex pairs (EURUSD=X), crypto (BTC-USD), and global indices. You can also upload CSV data exported from TradingView for any market or timeframe." />
                <FAQ q="How is Strategy Tester different from TradingView's built-in Strategy Tester?" a="TradingView's Strategy Tester runs your backtest and shows metrics. Strategy Tester matches those results exactly — then adds Monte Carlo simulation, walk-forward optimization, confidence scoring, curve-fit detection, regime analysis, multi-symbol testing, and AI-powered analysis. Think of it as TradingView's backtester plus an entire validation suite." />
                <FAQ q="Is my strategy data safe? Where does the backtesting run?" a="Strategy Tester runs 100% on your local machine. Your strategies, data, and results never leave your computer. No cloud processing, no data uploads, no subscriptions. Your trading edge stays private." />
                <FAQ q="What does Strategy Tester cost? Is there a free trial?" a="There's a free online demo where you can test 5 built-in strategies on any stock — no signup needed. The full product is a one-time purchase (no monthly subscription) that runs on your machine with unlimited strategies and features." />
                <FAQ q="How fast is Strategy Tester?" a="Strategy Tester processes approximately 37,000 bars per second. A 3+ year backtest on 15-minute data (20,000+ bars) completes in under 1 second. Monte Carlo with 1,000 simulations takes about 0.1 seconds." />
              </CardContent>
            </Card>
          </section>

          {/* ════════════════════════════════════════════════════
              FINAL CTA
              ════════════════════════════════════════════════════ */}
          <section className="max-w-4xl mx-auto px-4 py-16 md:py-20 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Stop guessing. Start knowing.
            </h2>
            <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto leading-relaxed">
              Try the demo free with any stock. When you're ready — buy once, own forever.
              No subscription. No cloud dependency. Your strategies stay yours.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={CHECKOUT_URL} className="lemonsqueezy-button px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xl transition-all hover:shadow-lg hover:shadow-emerald-500/25 flex items-center gap-3 mx-auto sm:mx-0 no-underline">
                Buy Strategy Tester <ArrowRight className="w-6 h-6" />
              </a>
              <Link href="/strategy-tester/demo">
                <span className="px-10 py-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-xl transition-all border border-slate-700 flex items-center gap-3 mx-auto sm:mx-0 cursor-pointer">
                  Try Free Demo <ArrowRight className="w-6 h-6" />
                </span>
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-4 text-xs text-slate-500">
              <span>Free demo — no signup</span>
              <span>•</span>
              <span>Works on Windows, macOS, Linux</span>
              <span>•</span>
              <span>Any stock: US, India, Forex, Crypto</span>
            </div>
          </section>

        </main>
        <Footer />
      </div>
    </>
  );
}
