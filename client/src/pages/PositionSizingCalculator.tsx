import { useState, useMemo } from "react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { strategies } from "@/data/strategies";
import { Calculator, AlertTriangle, CheckCircle, Target, DollarSign, TrendingDown, BarChart3, ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";

export default function PositionSizingCalculator() {
  const [accountSize, setAccountSize] = useState(25000);
  const [riskPercent, setRiskPercent] = useState(1);
  const [entryPrice, setEntryPrice] = useState(150);
  const [stopLossPrice, setStopLossPrice] = useState(147);
  const [targetPrice, setTargetPrice] = useState(156);

  const calc = useMemo(() => {
    const riskPerTrade = accountSize * (riskPercent / 100);
    const riskPerShare = Math.abs(entryPrice - stopLossPrice);
    const rewardPerShare = Math.abs(targetPrice - entryPrice);

    if (riskPerShare <= 0 || entryPrice <= 0) {
      return null;
    }

    const shares = Math.floor(riskPerTrade / riskPerShare);
    const positionValue = shares * entryPrice;
    const positionPercent = (positionValue / accountSize) * 100;
    const potentialLoss = shares * riskPerShare;
    const potentialProfit = shares * rewardPerShare;
    const riskRewardRatio = rewardPerShare / riskPerShare;
    const rMultiple = rewardPerShare / riskPerShare;

    // Required win rate for breakeven at this R:R
    const breakEvenWinRate = 1 / (1 + riskRewardRatio) * 100;

    return {
      shares,
      positionValue,
      positionPercent,
      potentialLoss,
      potentialProfit,
      riskRewardRatio,
      rMultiple,
      riskPerTrade,
      riskPerShare,
      breakEvenWinRate,
    };
  }, [accountSize, riskPercent, entryPrice, stopLossPrice, targetPrice]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Position Sizing Calculator — Free Trading Tool | TopTradingStrategy.com"
        description="Free position sizing calculator for day trading and swing trading. Calculate exactly how many shares to buy based on your account size, risk percentage, and stop loss distance. Includes risk-reward ratio and R-multiple analysis."
        canonicalPath="/position-sizing-calculator"
        type="website"
        keywords="position sizing calculator, trading calculator, how many shares to buy, risk per trade calculator, position size formula, trading risk management tool, R multiple calculator, risk reward ratio calculator"
      />
      <Navigation />

      <main className="container py-10">
        <Breadcrumbs items={[
          { label: "Tools" },
          { label: "Position Sizing Calculator" }
        ]} />

        <div className="grid lg:grid-cols-[1fr_400px] gap-8">
          {/* Left: Calculator */}
          <div>
            <h1 className="text-4xl font-bold text-white mb-3 flex items-center gap-3">
              <Calculator className="w-9 h-9 text-blue-400" />
              Position Sizing Calculator
            </h1>
            <p className="text-slate-300 mb-6 max-w-2xl">
              Calculate the exact number of shares to trade based on your account size and risk tolerance. Proper <strong>position sizing</strong> is the single most important risk management technique — it ensures no single trade can cause catastrophic damage to your account.
            </p>

            <img
              src="/images/tools/position-calculator-og.jpeg"
              alt="Position sizing calculator showing trade parameters, share quantity calculation, and risk-reward ratio analysis"
              loading="eager"
              className="w-full rounded-xl mb-8 border border-slate-700/50 max-h-[250px] object-cover"
            />

            {/* Input Fields */}
            <Card className="bg-slate-800/50 border-slate-700/50 mb-6">
              <CardHeader>
                <CardTitle className="text-lg text-white">Your Trade Parameters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* Account Size */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">
                    Account Size ($)
                  </label>
                  <input
                    type="number"
                    value={accountSize}
                    onChange={e => setAccountSize(Number(e.target.value))}
                    min={0}
                    className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:border-blue-500/50 text-sm"
                  />
                  <p className="text-xs text-slate-500 mt-1">Your total trading account balance</p>
                </div>

                {/* Risk Percent */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">
                    Risk Per Trade (%)
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={0.25}
                      max={5}
                      step={0.25}
                      value={riskPercent}
                      onChange={e => setRiskPercent(Number(e.target.value))}
                      className="flex-1 accent-blue-500"
                    />
                    <span className="w-16 text-right text-sm font-semibold text-blue-400">{riskPercent}%</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>Conservative (0.5%)</span>
                    <span>Standard (1-2%)</span>
                    <span>Aggressive (3%+)</span>
                  </div>
                </div>

                {/* Entry Price */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Entry Price ($)</label>
                    <input
                      type="number"
                      value={entryPrice}
                      onChange={e => setEntryPrice(Number(e.target.value))}
                      min={0}
                      step={0.01}
                      className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:border-blue-500/50 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Stop Loss ($)</label>
                    <input
                      type="number"
                      value={stopLossPrice}
                      onChange={e => setStopLossPrice(Number(e.target.value))}
                      min={0}
                      step={0.01}
                      className="w-full px-4 py-2.5 bg-slate-900/50 border border-red-500/30 rounded-lg text-white focus:outline-none focus:border-red-500/50 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Target Price ($)</label>
                    <input
                      type="number"
                      value={targetPrice}
                      onChange={e => setTargetPrice(Number(e.target.value))}
                      min={0}
                      step={0.01}
                      className="w-full px-4 py-2.5 bg-slate-900/50 border border-green-500/30 rounded-lg text-white focus:outline-none focus:border-green-500/50 text-sm"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Results */}
            {calc && (
              <Card className="bg-slate-800/50 border-blue-500/30 mb-6">
                <CardHeader>
                  <CardTitle className="text-lg text-white flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-400" />
                    Your Position Size
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Primary Result */}
                  <div className="bg-blue-500/10 rounded-xl p-6 mb-6 text-center border border-blue-500/20">
                    <div className="text-5xl font-bold text-blue-400 mb-1">{calc.shares}</div>
                    <div className="text-slate-400 text-sm">shares to buy</div>
                    <div className="text-slate-500 text-xs mt-1">
                      Position value: ${calc.positionValue.toLocaleString()} ({calc.positionPercent.toFixed(1)}% of account)
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-slate-900/50 rounded-lg p-3 text-center">
                      <DollarSign className="w-4 h-4 text-red-400 mx-auto mb-1" />
                      <div className="text-lg font-bold text-red-400">${calc.potentialLoss.toFixed(0)}</div>
                      <div className="text-xs text-slate-500">Max Loss</div>
                    </div>
                    <div className="bg-slate-900/50 rounded-lg p-3 text-center">
                      <DollarSign className="w-4 h-4 text-green-400 mx-auto mb-1" />
                      <div className="text-lg font-bold text-green-400">${calc.potentialProfit.toFixed(0)}</div>
                      <div className="text-xs text-slate-500">Target Profit</div>
                    </div>
                    <div className="bg-slate-900/50 rounded-lg p-3 text-center">
                      <BarChart3 className="w-4 h-4 text-purple-400 mx-auto mb-1" />
                      <div className="text-lg font-bold text-purple-400">{calc.riskRewardRatio.toFixed(1)}:1</div>
                      <div className="text-xs text-slate-500">Risk:Reward</div>
                    </div>
                    <div className="bg-slate-900/50 rounded-lg p-3 text-center">
                      <TrendingDown className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                      <div className="text-lg font-bold text-cyan-400">{calc.breakEvenWinRate.toFixed(0)}%</div>
                      <div className="text-xs text-slate-500">Breakeven Win Rate</div>
                    </div>
                  </div>

                  {/* Assessment */}
                  <div className="space-y-2">
                    {calc.riskRewardRatio >= 2 ? (
                      <div className="flex items-start gap-2 text-sm text-green-300">
                        <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        Excellent risk-reward ratio ({calc.riskRewardRatio.toFixed(1)}:1). You only need a {calc.breakEvenWinRate.toFixed(0)}% win rate to break even.
                      </div>
                    ) : calc.riskRewardRatio >= 1 ? (
                      <div className="flex items-start gap-2 text-sm text-yellow-300">
                        <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        Acceptable risk-reward ({calc.riskRewardRatio.toFixed(1)}:1), but ideally aim for 2:1 or better. You need a {calc.breakEvenWinRate.toFixed(0)}% win rate to break even.
                      </div>
                    ) : (
                      <div className="flex items-start gap-2 text-sm text-red-300">
                        <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        Poor risk-reward ({calc.riskRewardRatio.toFixed(1)}:1). Your target is closer than your stop — consider widening your target or tightening your stop.
                      </div>
                    )}

                    {calc.positionPercent > 25 && (
                      <div className="flex items-start gap-2 text-sm text-yellow-300">
                        <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        Position is {calc.positionPercent.toFixed(0)}% of your account. Consider whether this level of concentration is appropriate for your strategy.
                      </div>
                    )}

                    {riskPercent > 2 && (
                      <div className="flex items-start gap-2 text-sm text-yellow-300">
                        <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        Risking {riskPercent}% per trade is aggressive. Most professional traders risk 0.5-2% per trade maximum.
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Formula Explanation */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-lg text-white">The Position Sizing Formula</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50 font-mono text-sm text-center">
                  <span className="text-blue-400">Shares</span>
                  <span className="text-slate-400"> = </span>
                  <span className="text-green-400">(Account Size x Risk %)</span>
                  <span className="text-slate-400"> / </span>
                  <span className="text-red-400">(Entry - Stop Loss)</span>
                </div>

                <div className="space-y-3 text-sm text-slate-300">
                  <p>
                    This formula ensures that regardless of the stock price or stop distance, you risk the same dollar amount on every trade. A $150 stock with a $3 stop and a $30 stock with a $0.60 stop both risk the same amount if sized correctly.
                  </p>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Why This Matters</h4>
                    <ul className="space-y-1.5">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <strong>Consistent risk:</strong> Every trade risks exactly the same dollar amount, regardless of stock price
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <strong>Survive losing streaks:</strong> At 1% risk, you can lose 20 trades in a row and only be down 20%
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <strong>Scale with your account:</strong> As your account grows, position sizes automatically increase proportionally
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">
            {/* Quick Presets */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-sm text-slate-400 uppercase tracking-wider">Quick Presets</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  { label: "RSI(2) Trade", entry: 150, sl: 148.5, tp: 153, desc: "1% SL, 2% TP" },
                  { label: "VCP Breakout", entry: 85, sl: 79.9, tp: 106, desc: "6% SL, 25% TP" },
                  { label: "Gap & Go (SPY)", entry: 520, sl: 517.4, tp: 524, desc: "0.5% SL, 0.8% TP" },
                  { label: "200-SMA Trend", entry: 450, sl: 427.5, tp: 540, desc: "5% SL, 20% TP" },
                ].map(preset => (
                  <button
                    key={preset.label}
                    onClick={() => {
                      setEntryPrice(preset.entry);
                      setStopLossPrice(preset.sl);
                      setTargetPrice(preset.tp);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg bg-slate-900/50 border border-slate-700/50 hover:border-blue-500/50 transition text-sm"
                  >
                    <span className="text-white font-medium">{preset.label}</span>
                    <span className="text-xs text-slate-500 block">{preset.desc}</span>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Risk Guidelines */}
            <Card className="bg-yellow-500/5 border-yellow-500/20">
              <CardHeader>
                <CardTitle className="text-sm text-yellow-400 flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4" />
                  Risk Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs text-slate-300">
                <p><strong>Conservative (0.5%):</strong> Best for beginners and large accounts. Can survive 40+ consecutive losses.</p>
                <p><strong>Standard (1-2%):</strong> Used by most professional traders. The sweet spot for growth vs. protection.</p>
                <p><strong>Aggressive (3%+):</strong> Only for experienced traders with high win-rate strategies and small accounts they can afford to lose.</p>
              </CardContent>
            </Card>

            {/* Related Strategies */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader>
                <CardTitle className="text-sm text-slate-400 uppercase tracking-wider">Apply to These Strategies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5">
                {strategies.slice(0, 5).map(s => (
                  <Link
                    key={s.slug}
                    href={`/strategy/${s.slug}`}
                    className="block text-sm text-slate-400 hover:text-blue-400 transition py-1 flex items-center gap-1"
                  >
                    <ArrowRight className="w-3 h-3" />
                    {s.name}
                  </Link>
                ))}
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Position Sizing Calculator",
            description: "Free position sizing calculator for day trading and swing trading.",
            url: "https://toptradingstrategy.com/position-sizing-calculator",
            applicationCategory: "FinanceApplication",
            operatingSystem: "Web Browser",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          }),
        }}
      />
    </div>
  );
}
