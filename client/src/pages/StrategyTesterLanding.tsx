import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import {
  BarChart3, Zap, Shield, Target, TrendingUp, Brain,
  CheckCircle, ArrowRight, Download, Globe, Lock, Cpu,
  LineChart, Layers, Gauge, FlaskConical
} from "lucide-react";

function FeatureCard({ icon: Icon, title, desc }: {
  icon: any; title: string; desc: string;
}) {
  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-500/30 transition-colors">
      <CardContent className="p-6">
        <Icon className="w-8 h-8 text-blue-400 mb-3" />
        <h3 className="text-white font-semibold mb-2">{title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
      </CardContent>
    </Card>
  );
}

function CompareRow({ feature, us, them }: { feature: string; us: boolean; them: boolean }) {
  return (
    <tr className="border-b border-slate-700/50">
      <td className="p-3 text-slate-300 text-sm">{feature}</td>
      <td className="p-3 text-center">{us ? <CheckCircle className="w-5 h-5 text-emerald-400 mx-auto" /> : <span className="text-slate-600">—</span>}</td>
      <td className="p-3 text-center">{them ? <CheckCircle className="w-5 h-5 text-slate-500 mx-auto" /> : <span className="text-slate-600">—</span>}</td>
    </tr>
  );
}

export default function StrategyTesterLanding() {
  return (
    <>
      <SEOHead
        title="Strategy Tester — 100% TradingView-Accurate Backtesting Engine"
        description="The only backtesting engine that matches TradingView trade-for-trade. Test strategies with Monte Carlo simulation, walk-forward optimization, confidence scoring, and regime analysis. Python-powered, TradingView-accurate."
        canonicalPath="/strategy-tester"
      />
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navigation />
        <main>
          {/* Hero */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm mb-6">
              <Zap className="w-4 h-4" />
              100% TradingView-Accurate Execution
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              The Strategy Tester That<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                Gets It Right
              </span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed">
              176 out of 176 trades matched exactly. Zero discrepancy. Test your strategies with
              Monte Carlo simulation, walk-forward optimization, and AI-powered analysis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/strategy-tester/demo">
                <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-lg transition-colors flex items-center gap-2 mx-auto">
                  Try Free Demo
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <a href="#features">
                <button className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl text-lg transition-colors border border-slate-700">
                  See Features
                </button>
              </a>
            </div>
            <p className="text-sm text-slate-500 mt-4">No signup required. Test any stock instantly.</p>
          </section>

          {/* Social Proof */}
          <section className="max-w-5xl mx-auto px-4 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-white">176/176</div>
                <div className="text-sm text-slate-400 mt-1">Trades Matched</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">50+</div>
                <div className="text-sm text-slate-400 mt-1">Technical Indicators</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">37K</div>
                <div className="text-sm text-slate-400 mt-1">Bars/Second</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">100%</div>
                <div className="text-sm text-slate-400 mt-1">TradingView Accuracy</div>
              </div>
            </div>
          </section>

          {/* Problem */}
          <section className="max-w-4xl mx-auto px-4 py-16">
            <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/20 rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Your Backtest Says +40%. Reality Says -5%.
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
                TradingView users report up to 40% discrepancy between backtest and live results.
                The Strategy Tester matches TradingView's execution model exactly — so when your
                backtest says +40%, you can trust it.
              </p>
            </div>
          </section>

          {/* Features */}
          <section id="features" className="max-w-7xl mx-auto px-4 py-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-3">Everything You Need to Test with Confidence</h2>
              <p className="text-slate-400 max-w-xl mx-auto">From basic backtesting to institutional-grade analysis. No other Python tool offers this combination.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <FeatureCard icon={Target} title="TradingView-Accurate Execution" desc="Same-bar exits, trailing stops, pyramiding, gap-open logic — all matching TradingView's execution model exactly." />
              <FeatureCard icon={LineChart} title="Interactive TradingView Charts" desc="Candlestick charts with trade markers, indicator overlays, equity curve, volume, and buy-and-hold benchmark." />
              <FeatureCard icon={FlaskConical} title="Monte Carlo Simulation" desc="Reshuffle trades 1000+ times to build probability distributions. Know your P(profit) and worst-case drawdown." />
              <FeatureCard icon={Layers} title="Walk-Forward Optimization" desc="Rolling-window IS/OOS validation — the gold standard for parameter testing. Robustness score included." />
              <FeatureCard icon={Gauge} title="Confidence Scoring" desc="0-100 score (A-F grade) combining 6 signals: trade count, profit distribution, Monte Carlo, edge ratio." />
              <FeatureCard icon={Shield} title="Curve-Fit Detection" desc="6-signal fingerprint analysis detects overfitting: profit concentration, time dependency, edge decay." />
              <FeatureCard icon={Brain} title="AI-Powered Analysis" desc="Ask AI about your results. Get specific improvement suggestions with code snippets. Bring your own API key." />
              <FeatureCard icon={Globe} title="Multi-Symbol Testing" desc="Test one strategy across 50+ stocks simultaneously. Per-symbol breakdown with click-to-chart drill-down." />
              <FeatureCard icon={BarChart3} title="Regime-Aware Analysis" desc="Auto-segments by market condition (trending/ranging/volatile). Shows which regime your strategy works in." />
              <FeatureCard icon={Cpu} title="PineScript Support" desc="Upload .pine files directly — auto-translated or AI-translated. Every TradingView strategy, in Python." />
              <FeatureCard icon={TrendingUp} title="50+ Indicators" desc="EMA, RSI, MACD, Supertrend, Bollinger, ATR, DMI/ADX, CCI, Stochastic, and 40+ more — all matching TradingView." />
              <FeatureCard icon={Zap} title="37,000 Bars/Second" desc="Backtest 3+ years of 15-min data in under a second. Progress bar keeps you informed on longer runs." />
            </div>
          </section>

          {/* Comparison */}
          <section className="max-w-4xl mx-auto px-4 py-16">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">How We Compare</h2>
            <Card className="bg-slate-800/30 border-slate-700 overflow-hidden">
              <CardContent className="p-0">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-700 bg-slate-800/50">
                      <th className="text-left p-4 text-slate-400">Feature</th>
                      <th className="text-center p-4 text-blue-400 font-bold">Strategy Tester</th>
                      <th className="text-center p-4 text-slate-400">TradingView</th>
                    </tr>
                  </thead>
                  <tbody>
                    <CompareRow feature="TradingView-accurate execution" us={true} them={true} />
                    <CompareRow feature="Multi-symbol backtesting" us={true} them={false} />
                    <CompareRow feature="Monte Carlo simulation" us={true} them={false} />
                    <CompareRow feature="Walk-forward optimization" us={true} them={false} />
                    <CompareRow feature="Confidence scoring" us={true} them={false} />
                    <CompareRow feature="Curve-fit detection" us={true} them={false} />
                    <CompareRow feature="Regime-aware analysis" us={true} them={false} />
                    <CompareRow feature="AI strategy assistant" us={true} them={false} />
                    <CompareRow feature="Python API" us={true} them={false} />
                    <CompareRow feature="Bar replay" us={true} them={true} />
                    <CompareRow feature="PineScript support" us={true} them={true} />
                    <CompareRow feature="Interactive charts" us={true} them={true} />
                    <CompareRow feature="Runs offline (privacy)" us={true} them={false} />
                    <CompareRow feature="One-time purchase (no subscription)" us={true} them={false} />
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </section>

          {/* CTA */}
          <section className="max-w-4xl mx-auto px-4 py-16 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              See It In Action
            </h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Try the live demo — pick a strategy, enter any US stock ticker, and see results
              in seconds. No signup, no credit card, no download.
            </p>
            <Link href="/strategy-tester/demo">
              <button className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xl transition-colors flex items-center gap-3 mx-auto">
                Try Free Demo
                <ArrowRight className="w-6 h-6" />
              </button>
            </Link>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
