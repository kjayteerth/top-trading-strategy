import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import {
  BarChart3, Zap, Shield, Target, TrendingUp, Brain,
  CheckCircle, ArrowRight, Globe, Lock, Cpu, X,
  LineChart, Layers, Gauge, FlaskConical, Play,
  Eye, RefreshCw, Search, Download, ChevronDown,
  AlertTriangle, Monitor, Smartphone, Code, Users,
  DollarSign, Sparkles
} from "lucide-react";

/* ── Reusable ─────────────────────────────────────────── */

function CompareRow({ feature, us, tv, others }: {
  feature: string; us: boolean; tv: boolean; others: boolean;
}) {
  return (
    <tr className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
      <td className="p-3 text-slate-300 text-sm">{feature}</td>
      <td className="p-3 text-center">{us ? <CheckCircle className="w-4 h-4 text-emerald-400 mx-auto" /> : <X className="w-4 h-4 text-slate-600 mx-auto" />}</td>
      <td className="p-3 text-center">{tv ? <CheckCircle className="w-4 h-4 text-slate-400 mx-auto" /> : <X className="w-4 h-4 text-slate-600 mx-auto" />}</td>
      <td className="p-3 text-center">{others ? <CheckCircle className="w-4 h-4 text-slate-400 mx-auto" /> : <X className="w-4 h-4 text-slate-600 mx-auto" />}</td>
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

const MONTHLY_CHECKOUT = "https://checkout.dodopayments.com/buy/pdt_0Ng6Z1RT50tMxgkg1LHx3?quantity=1&showDiscounts=false";
const YEARLY_CHECKOUT = "https://checkout.dodopayments.com/buy/pdt_0Ng6ZCVEEkAxRuDnDkEtR?quantity=1&showDiscounts=false";
const LIFETIME_CHECKOUT = "https://checkout.dodopayments.com/buy/pdt_0Ng6ZPyPgpOSqI1XyZ8BU?quantity=1&showDiscounts=false";

/* ── Product mockups (CSS-only, no images needed) ────── */

function ChartMockup() {
  // Candle data: [open, close, high, low] — normalized to 0-100 scale
  const candles: [number,number,number,number,number][] = [
    // [open, close, high, low, bullish]
    [40,45,48,38,1],[45,42,47,40,0],[42,48,50,41,1],[48,46,51,44,0],[46,52,54,45,1],
    [52,50,55,48,0],[50,55,57,49,1],[55,53,58,51,0],[53,58,60,52,1],[58,56,61,54,0],
    [56,54,59,52,0],[54,50,56,48,0],[50,46,52,44,0],[46,49,51,44,1],[49,53,55,47,1],
    [53,57,59,51,1],[57,55,60,53,0],[55,60,62,54,1],[60,58,63,56,0],[58,62,65,57,1],
    [62,60,66,58,0],[60,65,68,59,1],[65,63,69,61,0],[63,67,70,62,1],[67,64,71,62,0],
    [64,68,72,63,1],[68,72,75,67,1],[72,70,76,68,0],[70,74,77,69,1],[74,71,78,69,0],
    [71,76,79,70,1],[76,73,80,71,0],[73,78,82,72,1],[78,76,83,74,0],[76,80,84,75,1],
    [80,78,85,76,0],[78,82,86,77,1],[82,79,87,77,0],[79,75,83,73,0],[75,72,78,70,0],
  ];

  return (
    <div className="bg-[#131722] rounded-xl border border-slate-700/50 overflow-hidden shadow-2xl">
      {/* Title bar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-700/50 text-[10px]">
        <span className="text-slate-400 font-medium">AAPL • RSI(2) Mean Reversion • 1Y</span>
        <div className="flex gap-1 text-[9px]">
          <span className="text-emerald-400 font-medium">+$5,200</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-500">PF 3.59</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-500">WR 67%</span>
        </div>
      </div>

      {/* Price scale on right */}
      <div className="relative">
        {/* Grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between py-2 pointer-events-none">
          {[0,1,2,3].map(i => <div key={i} className="border-b border-slate-700/20 w-full" />)}
        </div>

        {/* Price labels */}
        <div className="absolute right-0 top-0 bottom-0 w-12 flex flex-col justify-between py-2 text-[8px] text-slate-500 text-right pr-1.5 z-10 bg-gradient-to-l from-[#131722] via-[#131722] to-transparent">
          <span>$185</span><span>$175</span><span>$165</span><span>$155</span><span>$145</span>
        </div>

        {/* Candlestick SVG */}
        <svg viewBox="0 0 400 150" className="w-full h-40 md:h-48" preserveAspectRatio="none">
          {/* EMA line (smooth curve through candle midpoints) */}
          <path d="M5,108 C20,105 40,100 60,95 80,92 100,85 120,80 140,82 160,75 180,70 200,65 220,60 240,55 260,50 280,45 300,40 320,35 340,32 360,35 380,38 395,42" fill="none" stroke="#FF6D00" strokeWidth="1" opacity="0.6" />
          <path d="M5,112 C20,110 40,108 60,100 80,98 100,92 120,88 140,90 160,82 180,78 200,72 220,68 240,62 260,55 280,50 300,45 320,40 340,38 360,42 380,46 395,50" fill="none" stroke="#2962FF" strokeWidth="1" opacity="0.6" />

          {/* Candles */}
          {candles.map(([o, c, h, l, bull], i) => {
            const x = 5 + i * 10;
            const top = 145 - h * 1.4;
            const bot = 145 - l * 1.4;
            const bodyTop = 145 - Math.max(o, c) * 1.4;
            const bodyBot = 145 - Math.min(o, c) * 1.4;
            const color = bull ? "#26a69a" : "#ef5350";
            return (
              <g key={i}>
                {/* Wick */}
                <line x1={x+3} y1={top} x2={x+3} y2={bot} stroke={color} strokeWidth="0.8" />
                {/* Body */}
                <rect x={x} y={bodyTop} width={6} height={Math.max(bodyBot - bodyTop, 1)} fill={color} rx="0.5" />
              </g>
            );
          })}

          {/* Trade markers */}
          <g>
            {/* Buy 1 */}
            <polygon points="55,125 60,118 65,125" fill="#26a69a" />
            <text x="60" y="132" textAnchor="middle" fill="#26a69a" fontSize="6" fontWeight="bold">BUY</text>
            {/* Sell 1 */}
            <polygon points="135,48 140,55 145,48" fill="#ef5350" />
            <text x="140" y="44" textAnchor="middle" fill="#ef5350" fontSize="6" fontWeight="bold">+$1.8K</text>
            {/* Buy 2 */}
            <polygon points="175,82 180,75 185,82" fill="#26a69a" />
            <text x="180" y="89" textAnchor="middle" fill="#26a69a" fontSize="6" fontWeight="bold">BUY</text>
            {/* Sell 2 */}
            <polygon points="305,22 310,29 315,22" fill="#ef5350" />
            <text x="310" y="18" textAnchor="middle" fill="#ef5350" fontSize="6" fontWeight="bold">+$3.4K</text>
          </g>
        </svg>
      </div>

      {/* Volume bars */}
      <div className="h-6 border-t border-slate-700/30 px-1 flex items-end gap-[2px]">
        {candles.map(([,,,,bull], i) => (
          <div key={i} className="flex-1" style={{height: `${15 + Math.random() * 85}%`, background: bull ? 'rgba(38,166,154,0.3)' : 'rgba(239,83,80,0.3)'}} />
        ))}
      </div>

      {/* Equity curve */}
      <div className="h-14 border-t border-slate-700/30 px-1 py-1 relative">
        <div className="absolute left-2 top-1 text-[7px] text-slate-500">Equity Curve</div>
        <div className="absolute right-1.5 top-1 text-[8px] text-emerald-400 font-medium">$105,200</div>
        <svg viewBox="0 0 400 40" className="w-full h-10 mt-1" preserveAspectRatio="none">
          {/* Initial capital line */}
          <line x1="0" y1="32" x2="400" y2="32" stroke="#475569" strokeWidth="0.5" strokeDasharray="4 4" />
          {/* Equity */}
          <path d="M0,32 L20,31 L40,33 L60,30 L80,28 L100,25 L120,22 L140,24 L160,20 L180,18 L200,15 L220,16 L240,13 L260,10 L280,8 L300,6 L320,5 L340,4 L360,7 L380,9 L400,8" fill="none" stroke="#26a69a" strokeWidth="1.5" />
          <path d="M0,32 L20,31 L40,33 L60,30 L80,28 L100,25 L120,22 L140,24 L160,20 L180,18 L200,15 L220,16 L240,13 L260,10 L280,8 L300,6 L320,5 L340,4 L360,7 L380,9 L400,8 L400,40 L0,40 Z" fill="rgba(38,166,154,0.15)" />
          {/* Buy & hold dashed */}
          <path d="M0,32 L40,31 L80,29 L120,27 L160,25 L200,22 L240,19 L280,16 L320,14 L360,12 L400,11" fill="none" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      </div>

      {/* Strategy tester tabs */}
      <div className="flex border-t border-slate-700/50 text-[9px]">
        <div className="px-3 py-1.5 text-blue-400 border-b-2 border-blue-400 font-medium">Overview</div>
        <div className="px-3 py-1.5 text-slate-500">Trades</div>
        <div className="px-3 py-1.5 text-slate-500">Download</div>
        <div className="px-3 py-1.5 text-slate-500">Advanced</div>
      </div>
    </div>
  );
}

function ConfidenceMockup() {
  return (
    <div className="bg-[#131722] rounded-xl border border-slate-700/50 p-4 shadow-2xl">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-slate-400 font-medium">Confidence Score</span>
        <span className="text-2xl font-bold text-emerald-400">78<span className="text-sm text-slate-500">/100</span></span>
      </div>
      <div className="w-full bg-slate-700 rounded-full h-2 mb-3">
        <div className="bg-emerald-400 h-2 rounded-full" style={{width: "78%"}} />
      </div>
      <div className="space-y-1.5">
        {[
          ["Trade Count", 95, "#26a69a"],
          ["Monte Carlo P(profit)", 85, "#26a69a"],
          ["Curve-Fit Risk", 80, "#26a69a"],
          ["Edge per Trade", 60, "#FFEA00"],
          ["Profit Distribution", 45, "#FFEA00"],
        ].map(([label, score, color]) => (
          <div key={label as string} className="flex items-center gap-2 text-[10px]">
            <span className="w-28 text-slate-500">{label as string}</span>
            <div className="flex-1 bg-slate-700 rounded-full h-1">
              <div className="h-1 rounded-full" style={{width: `${score}%`, background: color as string}} />
            </div>
            <span className="text-slate-400 w-6 text-right">{score as number}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────── */

export default function StrategyTesterLanding() {
  // Use Dodo Payments for checkout
  return (
    <>
      <SEOHead
        title="Strategy Tester — Backtesting Software That Matches TradingView Trade-for-Trade"
        description="Backtest trading strategies with 100% TradingView accuracy. 176/176 trades matched. Monte Carlo, walk-forward, curve-fit detection, AI analysis. Test RSI, MACD, Bollinger Bands on any stock. Free demo available."
        canonicalPath="/strategy-tester"
        keywords="backtesting software, strategy tester, backtest trading strategy, trading strategy backtesting, TradingView strategy tester alternative, backtesting tool, free backtesting software, Python backtesting, Monte Carlo trading, walk-forward optimization, nifty backtesting tool"
      />
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Breadcrumbs */}
          <div className="pt-4">
            <Breadcrumbs items={[{ label: "Strategy Tester" }]} />
          </div>

          {/* ═══════ HERO + PRODUCT VISUAL ═══════ */}
          <section className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center pt-10 md:pt-16 pb-10">
            {/* Left: Copy */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-full text-red-400 text-xs font-medium mb-5">
                <AlertTriangle className="w-3 h-3" />
                70% of backtested strategies fail when traded live
              </div>

              <h1 className="text-3xl md:text-5xl lg:text-[3.4rem] font-bold text-white mb-5 leading-[1.1] tracking-tight">
                Backtesting software<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-400">
                  that tells you the truth.
                </span>
              </h1>

              <p className="text-base md:text-lg text-slate-400 mb-3 leading-relaxed max-w-lg">
                Strategy Tester matches TradingView <strong className="text-white">trade-for-trade</strong> — then
                runs Monte Carlo, walk-forward, and curve-fit detection to tell you if those results
                are actually trustworthy.
              </p>
              <p className="text-sm text-slate-500 mb-6">
                176/176 trades matched. Zero discrepancy. No other tool can say that.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-2">
                <a href="#pricing" className="px-7 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-emerald-500/25 flex items-center gap-2 no-underline text-base">
                  Buy Strategy Tester <ArrowRight className="w-4 h-4" />
                </a>
                <Link href="/strategy-tester/demo">
                  <span className="px-7 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl transition-all border border-slate-700 flex items-center gap-2 cursor-pointer text-base">
                    Try Free Demo <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
              <p className="text-xs text-slate-600">No signup for demo • Windows, macOS, Linux</p>
            </div>

            {/* Right: Product mockup */}
            <div className="lg:pl-4">
              <ChartMockup />
            </div>
          </section>

          {/* ═══════ PROOF BAR ═══════ */}
          <section className="py-8">
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div><div className="text-2xl md:text-3xl font-bold text-white">176<span className="text-emerald-400">/176</span></div><div className="text-xs text-slate-400 mt-1">Trades matched exactly</div></div>
                <div><div className="text-2xl md:text-3xl font-bold text-white">0<span className="text-emerald-400">%</span></div><div className="text-xs text-slate-400 mt-1">Discrepancy vs TradingView</div></div>
                <div><div className="text-2xl md:text-3xl font-bold text-white">50<span className="text-blue-400">+</span></div><div className="text-xs text-slate-400 mt-1">Technical indicators</div></div>
                <div><div className="text-2xl md:text-3xl font-bold text-white">37<span className="text-blue-400">K</span></div><div className="text-xs text-slate-400 mt-1">Bars per second</div></div>
              </div>
            </div>
          </section>

          {/* ═══════ THE PROBLEM ═══════ */}
          <section className="py-14 max-w-4xl mx-auto" id="why">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-5 leading-tight">
              Why your backtest doesn't match <span className="text-red-400">live trading.</span>
            </h2>
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                TradingView's Strategy Tester uses <a href="/how-to-backtest" className="text-blue-400 hover:underline">simplified intrabar assumptions</a> and
                unrealistic fills that can make backtests <strong className="text-white">30-50% too optimistic</strong>. It doesn't tell
                you whether your results are <a href="/blog/5-mistakes-new-traders-make-with-backtesting" className="text-blue-400 hover:underline">curve-fit to historical data</a>.
              </p>
              <p>
                A <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2507040" className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">peer-reviewed study</a> found
                that <strong className="text-red-400">58% of retail algo models collapse within 3 months</strong> due to overfitting.
                Quantopian's <a href="https://arxiv.org/abs/1603.00645" className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">analysis of 888 strategies</a> concluded
                that backtest Sharpe ratios have <em>almost zero predictive power</em> for live returns.
              </p>
            </div>
            <div className="mt-6 bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-5">
              <p className="text-emerald-400 font-medium leading-relaxed">
                What if your backtest was 100% accurate — and then told you <em>whether to trust it</em> before you risked real money?
              </p>
            </div>
          </section>

          {/* ═══════ WHO IS THIS FOR ═══════ */}
          <section className="py-10 max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">Built for traders who take backtesting seriously.</h2>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { icon: LineChart, title: "TradingView traders", desc: "You have a Pine Script strategy that looks great on TradingView — but you need to know if it's overfit before going live. Upload your .pine file and get the truth." },
                { icon: Code, title: "Python quants", desc: "You want full programmatic control — custom indicators, parameter sweeps, walk-forward validation. Strategy Tester gives you a Python API with 50+ indicators that match TradingView exactly." },
                { icon: Users, title: "No-code traders", desc: "You don't code — but you still want institutional-grade analysis. The Web Dashboard lets you pick a strategy, enter a ticker, click Run. Monte Carlo and confidence scoring included." },
              ].map((p) => (
                <div key={p.title} className="bg-slate-800/30 border border-slate-700/40 rounded-xl p-5">
                  <p.icon className="w-6 h-6 text-blue-400 mb-3" />
                  <h3 className="text-white font-semibold mb-2 text-sm">{p.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ═══════ ACCURACY PROOF + CONFIDENCE MOCKUP ═══════ */}
          <section className="py-14 max-w-5xl mx-auto" id="accuracy">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              {/* Verification */}
              <div>
                <p className="text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">Verified Accuracy</p>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  We didn't approximate TradingView. We replicated it.
                </h2>
                <p className="text-slate-400 leading-relaxed mb-4 text-sm">
                  Same-bar exits. Trailing stops that ratchet. Gap-open fills. Direction-aware tick rounding.
                  Every edge case — matched exactly.
                </p>
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
                  <div className="text-xs text-slate-500 mb-2 font-medium">Trade-for-Trade Match</div>
                  <div className="space-y-1.5">
                    {[["Net Profit","$23,622.38"],["Win Rate","56.45%"],["Profit Factor","1.847"],["Max Drawdown","8.23%"],["Sharpe Ratio","1.204"],["Total Trades","176"]].map(([m,v]) => (
                      <div key={m} className="flex items-center justify-between bg-slate-900/60 rounded px-3 py-1.5 text-xs">
                        <span className="text-slate-400">{m}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-slate-500">TV: {v}</span>
                          <span className="text-emerald-400 font-medium">ST: {v}</span>
                          <CheckCircle className="w-3 h-3 text-emerald-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Confidence mockup */}
              <div>
                <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">Beyond Accuracy</p>
                <h3 className="text-xl font-bold text-white mb-4">
                  A backtest without validation is just a pretty chart.
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  Knowing your strategy returned +40% is nice. Knowing <strong className="text-white">whether that +40% is real</strong> is everything.
                </p>
                <ConfidenceMockup />
              </div>
            </div>
          </section>

          {/* ═══════ TRUST TOOLS (6 cards) ═══════ */}
          <section className="py-14 max-w-5xl mx-auto" id="features">
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-2">
              Beyond backtesting — know if you should actually trade it.
            </h2>
            <p className="text-slate-400 text-center mb-8 text-sm">Other tools give you a number. Strategy Tester gives you a <strong className="text-white">verdict</strong>.</p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { icon: FlaskConical, color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20", title: "Monte Carlo Simulation", desc: "Reshuffle trades 1,000+ times. Know your probability of profit, worst-case drawdown, and confidence intervals." },
                { icon: Layers, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20", title: "Walk-Forward Optimization", desc: "Optimize on past data, test on unseen data, repeat. The gold standard — if your strategy survives, it's real." },
                { icon: Gauge, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20", title: "Confidence Score (0-100)", desc: "One number combining trade count, profit distribution, Monte Carlo, win/loss consistency, and edge strength." },
                { icon: Shield, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20", title: "Curve-Fit Detection", desc: "6 statistical tests catch overfitting before your money does: concentration, time dependency, edge decay." },
                { icon: TrendingUp, color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20", title: "Regime Analysis", desc: "Auto-segments results by market condition. Know when your strategy works and when to sit out." },
                { icon: Brain, color: "text-pink-400", bg: "bg-pink-500/10 border-pink-500/20", title: "AI Strategy Assistant", desc: "Ask AI: \"Why is my win rate low?\" Get specific answers with code. Bring your own Claude, GPT, or Gemini key." },
              ].map((f) => (
                <div key={f.title} className={`${f.bg} border rounded-xl p-5`}>
                  <f.icon className={`w-5 h-5 ${f.color} mb-2`} />
                  <h3 className="text-white font-semibold text-sm mb-1">{f.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ═══════ MORE FEATURES (compact grid) ═══════ */}
          <section className="py-8 max-w-5xl mx-auto">
            <h3 className="text-base font-bold text-white mb-4 text-center">Plus everything you'd expect from professional backtesting software.</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
              {[
                { icon: Globe, t: "Multi-Symbol Testing", d: "50+ stocks at once" },
                { icon: LineChart, t: "TradingView Charts", d: "Candlesticks + markers" },
                { icon: Play, t: "Bar Replay", d: "Step through bar by bar" },
                { icon: Search, t: "Parameter Optimizer", d: "Grid search ranges" },
                { icon: RefreshCw, t: "Buy & Hold Benchmark", d: "Auto alpha calc" },
                { icon: Eye, t: "50+ Indicators", d: "EMA, RSI, MACD, ATR..." },
                { icon: Cpu, t: "PineScript Support", d: "Upload .pine files" },
                { icon: Lock, t: "100% Offline", d: "Strategies stay private" },
                { icon: Download, t: "CSV Export", d: "Trades + equity curve" },
                { icon: Monitor, t: "Web Dashboard", d: "No coding required" },
                { icon: Zap, t: "37K Bars/Sec", d: "Under 1 second" },
                { icon: Smartphone, t: "Any Market", d: "US, India, forex, crypto" },
              ].map((f) => (
                <div key={f.t} className="bg-slate-800/20 border border-slate-700/30 rounded-lg p-2.5">
                  <f.icon className="w-3.5 h-3.5 text-blue-400 mb-1" />
                  <div className="text-white text-[11px] font-semibold">{f.t}</div>
                  <div className="text-slate-500 text-[10px]">{f.d}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ═══════ COMPARISON TABLE ═══════ */}
          <section className="py-14 max-w-4xl mx-auto" id="compare">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 text-center">How Strategy Tester compares.</h2>
            <p className="text-slate-400 text-center mb-6 text-sm">We're not replacing TradingView. We're completing it.</p>
            <Card className="bg-slate-800/30 border-slate-700 overflow-hidden rounded-xl">
              <CardContent className="p-0 overflow-x-auto">
                <table className="w-full text-sm min-w-[520px]">
                  <thead>
                    <tr className="border-b border-slate-700 bg-slate-800/50">
                      <th className="text-left p-3 text-slate-400 font-medium text-xs">Feature</th>
                      <th className="text-center p-3 text-emerald-400 font-bold text-xs">Strategy Tester</th>
                      <th className="text-center p-3 text-slate-500 text-xs">TradingView</th>
                      <th className="text-center p-3 text-slate-500 text-xs">FXReplay / Backtrader</th>
                    </tr>
                  </thead>
                  <tbody>
                    <CompareRow feature="TradingView-accurate execution" us={true} tv={true} others={false} />
                    <CompareRow feature="Monte Carlo simulation" us={true} tv={false} others={false} />
                    <CompareRow feature="Walk-forward optimization" us={true} tv={false} others={false} />
                    <CompareRow feature="Confidence scoring (0-100)" us={true} tv={false} others={false} />
                    <CompareRow feature="Curve-fit / overfitting detection" us={true} tv={false} others={false} />
                    <CompareRow feature="Regime-aware analysis" us={true} tv={false} others={false} />
                    <CompareRow feature="Multi-symbol backtesting" us={true} tv={false} others={false} />
                    <CompareRow feature="AI strategy assistant" us={true} tv={false} others={false} />
                    <CompareRow feature="PineScript support" us={true} tv={true} others={false} />
                    <CompareRow feature="Bar replay" us={true} tv={true} others={true} />
                    <CompareRow feature="Python API" us={true} tv={false} others={true} />
                    <CompareRow feature="Indian stocks (NSE/BSE/Nifty)" us={true} tv={true} others={false} />
                    <CompareRow feature="Runs offline (privacy)" us={true} tv={false} others={true} />
                    <CompareRow feature="One-time purchase" us={true} tv={false} others={true} />
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </section>

          {/* ═══════ PRICING ═══════ */}
          <section className="py-14 max-w-5xl mx-auto scroll-mt-24" id="pricing">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 text-center">Simple pricing. All features included.</h2>
            <p className="text-slate-400 mb-8 text-sm text-center">Every plan includes the full product. Choose how long you want access.</p>
            <div className="grid md:grid-cols-3 gap-5">

              {/* Monthly */}
              <Card className="bg-slate-800/30 border-slate-700 rounded-2xl overflow-hidden">
                <CardContent className="p-6 text-center">
                  <h3 className="text-white font-semibold mb-1">Monthly</h3>
                  <p className="text-slate-500 text-xs mb-4">Try it risk-free</p>
                  <div className="flex items-baseline justify-center gap-1 mb-1">
                    <span className="text-4xl font-bold text-white">$29</span>
                    <span className="text-slate-400 text-sm">/month</span>
                  </div>
                  <p className="text-slate-500 text-[10px] mb-5">Cancel anytime</p>
                  <a href={MONTHLY_CHECKOUT} target="_blank" rel="noopener noreferrer" className="block w-full py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-xl text-sm transition-all no-underline text-center">
                    Get Monthly
                  </a>
                  <ul className="mt-5 space-y-2 text-left text-xs text-slate-400">
                    <li className="flex gap-2"><CheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />All features included</li>
                    <li className="flex gap-2"><CheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />3 machine activations</li>
                    <li className="flex gap-2"><CheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />Updates during subscription</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Annual — Highlighted */}
              <Card className="bg-slate-800/30 border-emerald-500/40 rounded-2xl overflow-hidden relative">
                <div className="absolute top-0 left-0 right-0 bg-emerald-500 text-white text-[10px] font-bold text-center py-1 uppercase tracking-wider">
                  Most Popular — Save 72%
                </div>
                <CardContent className="p-6 pt-8 text-center">
                  <h3 className="text-white font-semibold mb-1">Annual</h3>
                  <p className="text-slate-500 text-xs mb-4">Best value for active traders</p>
                  <div className="flex items-baseline justify-center gap-1 mb-1">
                    <span className="text-4xl font-bold text-white">$99</span>
                    <span className="text-slate-400 text-sm">/year</span>
                  </div>
                  <p className="text-slate-500 text-[10px] mb-5">Just $8.25/month</p>
                  <a href={YEARLY_CHECKOUT} target="_blank" rel="noopener noreferrer" className="block w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-sm transition-all hover:shadow-lg hover:shadow-emerald-500/25 no-underline text-center">
                    Get Annual — Save 72%
                  </a>
                  <ul className="mt-5 space-y-2 text-left text-xs text-slate-400">
                    <li className="flex gap-2"><CheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />All features included</li>
                    <li className="flex gap-2"><CheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />3 machine activations</li>
                    <li className="flex gap-2"><CheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />Updates during subscription</li>
                    <li className="flex gap-2"><Sparkles className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />Priority support</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Lifetime */}
              <Card className="bg-slate-800/30 border-slate-700 rounded-2xl overflow-hidden">
                <CardContent className="p-6 text-center">
                  <h3 className="text-white font-semibold mb-1">Lifetime</h3>
                  <p className="text-slate-500 text-xs mb-4">Pay once, own forever</p>
                  <div className="flex items-baseline justify-center gap-1 mb-1">
                    <span className="text-4xl font-bold text-white">$299</span>
                    <span className="text-slate-400 text-sm">one-time</span>
                  </div>
                  <p className="text-slate-500 text-[10px] mb-5">Never pay again</p>
                  <a href={LIFETIME_CHECKOUT} target="_blank" rel="noopener noreferrer" className="block w-full py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-xl text-sm transition-all no-underline text-center">
                    Get Lifetime
                  </a>
                  <ul className="mt-5 space-y-2 text-left text-xs text-slate-400">
                    <li className="flex gap-2"><CheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />All features included</li>
                    <li className="flex gap-2"><CheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />3 machine activations</li>
                    <li className="flex gap-2"><CheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />Lifetime updates forever</li>
                    <li className="flex gap-2"><Sparkles className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />Priority support</li>
                  </ul>
                </CardContent>
              </Card>

            </div>
            <p className="text-center text-xs text-slate-500 mt-5">
              All plans include the full product. <Link href="/strategy-tester/demo" className="text-blue-400 hover:underline">Try the free demo</Link> before buying — no signup needed.
            </p>
          </section>

          {/* ═══════ FOUNDER NOTE ═══════ */}
          <section className="py-14 max-w-3xl mx-auto">
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-7 md:p-9">
              <h2 className="text-lg font-bold text-white mb-3">Why I built this.</h2>
              <div className="space-y-3 text-slate-400 leading-relaxed text-sm">
                <p>I spent months building a strategy on TradingView. The backtest looked amazing. I went live. Within two weeks, the results were nothing like the backtest.</p>
                <p>So I rebuilt TradingView's execution model in Python, bar by bar, until <strong className="text-white">every single trade matched exactly</strong>. 176 trades. Zero discrepancy. Then I added the validation tools I wished existed.</p>
                <p className="text-slate-300">Now I use it every day. And I think you should too.</p>
              </div>
            </div>
          </section>

          {/* ═══════ FAQ ═══════ */}
          <section className="py-14 max-w-3xl mx-auto" id="faq">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">Frequently Asked Questions</h2>
            <Card className="bg-slate-800/30 border-slate-700 rounded-xl overflow-hidden">
              <CardContent className="p-0">
                <FAQ q="Is backtesting reliable? Does it actually work?" a="Backtesting is reliable when the execution model is accurate and results are validated. Strategy Tester uses a TradingView-matched execution model (verified 176/176 trades) plus Monte Carlo and walk-forward validation to catch overfitting." />
                <FAQ q="Why doesn't my TradingView backtest match live trading?" a="TradingView uses simplified intrabar assumptions and perfect fills. These can make backtests 30-50% too optimistic. Strategy Tester replicates TradingView's exact execution model and adds validation tools." />
                <FAQ q="How do I know if my strategy is overfit?" a="Strategy Tester includes curve-fit detection with 6 statistical tests plus walk-forward optimization — the gold standard for detecting overfitting." />
                <FAQ q="What is Monte Carlo simulation in trading?" a="Monte Carlo reshuffles your trades 1,000+ times to answer: 'Would I still be profitable with a different sequence of wins and losses?' It gives probability distributions, not single point estimates." />
                <FAQ q="Can I backtest without coding?" a="Yes. The Web Dashboard lets you select a strategy, enter a ticker, and click Run. No coding needed. You can also upload PineScript files directly." />
                <FAQ q="Does it support Indian stocks (NSE/BSE/Nifty)?" a="Yes. Built-in support for NSE (.NS), BSE (.BO), Nifty 50, Bank Nifty. Also US stocks, forex, and crypto." />
                <FAQ q="How is this different from TradingView's Strategy Tester?" a="TradingView runs your backtest. Strategy Tester matches those results — then adds Monte Carlo, walk-forward, confidence scoring, curve-fit detection, regime analysis, multi-symbol testing, and AI analysis." />
                <FAQ q="Is my strategy data safe?" a="Strategy Tester runs 100% on your machine. Your strategies and data never leave your computer." />
                <FAQ q="What does it cost?" a="Three plans: Monthly ($29/mo), Annual ($99/year — save 72%), or Lifetime ($299 one-time — pay once, own forever). All plans include every feature. Free demo available — no signup needed." />
                <FAQ q="How fast is it?" a="37,000 bars per second. A 3+ year backtest on 15-minute data completes in under 1 second. Monte Carlo with 1,000 simulations: 0.1 seconds." />
              </CardContent>
            </Card>
          </section>

          {/* ═══════ FINAL CTA ═══════ */}
          <section className="py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Stop guessing. Start knowing.</h2>
            <p className="text-slate-400 mb-8 max-w-lg mx-auto">
              Try the demo free. When you're ready — buy once, own forever.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="#pricing" className="px-9 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-lg transition-all hover:shadow-lg hover:shadow-emerald-500/25 flex items-center gap-2 mx-auto sm:mx-0 no-underline">
                Buy Strategy Tester <ArrowRight className="w-5 h-5" />
              </a>
              <Link href="/strategy-tester/demo">
                <span className="px-9 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-lg transition-all border border-slate-700 flex items-center gap-2 mx-auto sm:mx-0 cursor-pointer">
                  Try Free Demo <ArrowRight className="w-5 h-5" />
                </span>
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-4 text-xs text-slate-500">
              <span>Free demo — no signup</span><span>•</span>
              <span>Windows, macOS, Linux</span><span>•</span>
              <span>US, India, Forex, Crypto</span>
            </div>
          </section>

        </main>
        <Footer />
      </div>
    </>
  );
}
