import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { strategies } from "@/data/strategies";
import { CheckCircle, XCircle, AlertTriangle, BarChart3, Target, ArrowRight, BookOpen, Zap } from "lucide-react";
import Footer from "@/components/Footer";

export default function HowToBacktest() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="How to Backtest a Trading Strategy — Complete Step-by-Step Guide (2026)"
        description="Learn how to backtest a trading strategy the right way. Step-by-step guide covering data quality, avoiding curve-fitting, realistic assumptions, out-of-sample testing, and evaluating results. Includes TradingView Pine Script examples."
        canonicalPath="/how-to-backtest"
        type="article"
        keywords="how to backtest a trading strategy, backtesting guide, trading strategy backtesting, TradingView backtesting, Pine Script backtesting, avoid curve fitting, out of sample testing, backtesting best practices, how to validate a trading strategy"
      />
      <Navigation />

      <main className="container py-10 max-w-4xl">
        <Breadcrumbs items={[
          { label: "Resources" },
          { label: "How to Backtest" }
        ]} />

        <article>
          <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
            <span>Published: January 25, 2026</span>
            <span>&bull;</span>
            <span>Last Updated: March 2026</span>
            <span>&bull;</span>
            <span>By TopTradingStrategy.com Research Team</span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            How to Backtest a Trading Strategy: The Complete Guide
          </h1>
          <p className="text-lg text-slate-300 mb-8 leading-relaxed">
            <strong>Backtesting</strong> is the process of testing a <Link href="/trading-strategy-vs-setup" className="text-blue-400 hover:text-blue-300 transition">trading strategy</Link> against historical market data to see how it would have performed in the past. Done correctly, backtesting gives you confidence that a strategy has a real edge before you risk real money. Done poorly, it creates a dangerous illusion of profitability. This guide covers every step from data selection to result interpretation.
          </p>

          {/* Why Backtest */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-blue-400" />
              Why Backtesting Matters
            </h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              Trading without backtesting is gambling. Every strategy on <Link href="/" className="text-blue-400 hover:text-blue-300 transition">TopTradingStrategy.com</Link> has been rigorously backtested — and you should demand the same evidence from any strategy you consider trading. Here's why:
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: "Verify the Edge Exists", desc: "A strategy might sound logical, but backtesting reveals whether it actually produces positive expectancy over hundreds or thousands of trades." },
                { title: "Understand the Drawdowns", desc: "Every strategy has losing streaks. Backtesting shows the worst-case drawdown so you can size your positions appropriately and set realistic expectations." },
                { title: "Optimize Parameters Carefully", desc: "Backtesting lets you test different parameter values (RSI period, moving average length) to find robust settings — though over-optimization is a trap to avoid." },
                { title: "Build Confidence to Execute", desc: "When you've seen 10+ years of data showing your strategy works, you can follow the rules through inevitable losing streaks without abandoning ship." },
              ].map((item, i) => (
                <Card key={i} className="bg-slate-800/50 border-slate-700/50">
                  <CardContent className="pt-4">
                    <h3 className="font-semibold text-white text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-slate-400">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Step-by-Step */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Target className="w-6 h-6 text-purple-400" />
              Step-by-Step Backtesting Process
            </h2>

            {[
              {
                step: 1,
                title: "Define Your Strategy Rules Completely",
                content: "Before touching any data, write down every rule in mechanical, unambiguous terms. Include: entry conditions, exit conditions (profit target, stop loss, and time-based), position sizing rules, and any filters (trend direction, volatility, volume). If you can't code it or explain it to someone who knows nothing about trading, it's not specific enough.",
                tip: "Example: The RSI(2) strategy says 'Buy at close when RSI(2) < 10 AND price > 200-day SMA. Sell when RSI(2) > 50 OR after 5 trading days. Risk 1% per trade.' — every word is testable.",
              },
              {
                step: 2,
                title: "Select Your Data Source",
                content: "Data quality is the foundation of reliable backtesting. You need clean, adjusted daily data that accounts for stock splits, dividends, and delistings. Free sources include Yahoo Finance and TradingView (with limitations). Paid sources like Norgate Data, CSI Data, or Tiingo offer survivorship-bias-free databases. For US stocks, ensure your data includes delisted stocks to avoid survivorship bias — testing only on stocks that 'survived' to today creates unrealistically optimistic results.",
                tip: "Red flag: If your data source only has currently-listed stocks, your backtest will be inflated because it excludes companies that went bankrupt or were delisted.",
              },
              {
                step: 3,
                title: "Split Into In-Sample and Out-of-Sample Periods",
                content: "Divide your data into two separate periods: in-sample (IS) for developing and optimizing your strategy, and out-of-sample (OOS) for validating it. A common split is 70% IS / 30% OOS. For example, with 15 years of data, develop on the first 10 years and test on the last 5 years. NEVER look at the OOS data until you've finalized your strategy rules. The OOS test is your one chance to verify the edge is real — if you peek and adjust, you've contaminated it.",
                tip: "Advanced: Walk-forward analysis divides data into multiple rolling IS/OOS windows, providing a more robust validation than a single split.",
              },
              {
                step: 4,
                title: "Include Realistic Trading Costs",
                content: "Your backtest must account for the real costs of trading. Include: commissions ($0-0.005/share for most brokers), slippage (0.05-0.20% per trade depending on liquidity), and bid-ask spread impact (especially for less liquid stocks). These costs seem small per trade but compound over hundreds of trades. A strategy showing 0.3% average gain per trade can become unprofitable with 0.2% round-trip costs.",
                tip: "Rule of thumb: Add 0.1% slippage per side (0.2% round trip) for liquid large-cap stocks. For small-caps, use 0.3-0.5% per side.",
              },
              {
                step: 5,
                title: "Run the Backtest",
                content: "Execute your strategy rules mechanically across the in-sample data period. Every trade must follow the exact same rules — no discretionary overrides. For each trade, record: entry date/price, exit date/price, position size, P&L, and which rules triggered the entry and exit. Tools for backtesting include TradingView (Pine Script), Python (with pandas and backtrader), AmiBroker, or Excel for simpler strategies.",
                tip: "TradingView's Strategy Tester is a great free option. Our strategy pages include Pine Script code templates you can use as starting points.",
              },
              {
                step: 6,
                title: "Evaluate Key Performance Metrics",
                content: "Don't just look at total return. A complete evaluation includes: Win Rate (percentage of profitable trades), Profit Factor (gross profit / gross loss, need >1.5), Sharpe Ratio (risk-adjusted return, need >1.0), Maximum Drawdown (largest peak-to-trough decline, want <20%), Average R-Multiple (average reward per unit of risk), Number of Trades (need 100+ for statistical significance), and Expectancy (average $ won per trade).",
                tip: "A strategy with a 90% win rate but a -10R average loss is worse than one with 40% win rate and 3R average wins. Always look at the full picture.",
              },
              {
                step: 7,
                title: "Validate on Out-of-Sample Data",
                content: "Now — and only now — run your finalized strategy on the out-of-sample data you set aside in Step 3. This is the moment of truth. The OOS results should show similar characteristics to the IS results: comparable win rate (within 5-10%), similar profit factor, and reasonable drawdowns. If OOS performance is dramatically worse than IS, the strategy is likely curve-fit to the IS data and should not be traded.",
                tip: "Expect OOS results to be 20-30% worse than IS results. If they're roughly in the same ballpark, the edge is likely real.",
              },
              {
                step: 8,
                title: "Paper Trade Before Going Live",
                content: "After passing the OOS test, paper trade the strategy for 1-3 months to verify that you can execute it properly in real-time conditions. Paper trading reveals execution challenges that backtesting cannot: Can you actually enter at the close? Do your orders fill at the expected price? Can you psychologically handle the losing streaks? Start with small real-money positions only after successful paper trading.",
                tip: "Track your paper trades in a trading journal. Compare your fills to what the backtest assumes — if there's a big gap, your live results will differ from backtested results.",
              },
            ].map(item => (
              <div key={item.step} className="mb-6">
                <div className="flex items-start gap-4 mb-3">
                  <span className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0 font-bold text-lg">{item.step}</span>
                  <h3 className="text-xl font-bold text-white pt-1.5">{item.title}</h3>
                </div>
                <div className="ml-14">
                  <p className="text-slate-300 leading-relaxed mb-3">{item.content}</p>
                  <div className="bg-blue-500/5 border border-blue-500/20 rounded-lg p-3">
                    <p className="text-sm text-slate-300"><Zap className="w-4 h-4 text-blue-400 inline mr-1" /><strong>Pro tip:</strong> {item.tip}</p>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Common Mistakes */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-yellow-400" />
              7 Deadly Backtesting Mistakes
            </h2>
            <div className="space-y-3">
              {[
                { mistake: "Curve fitting / over-optimization", fix: "Keep rules simple (2-4 parameters max). If your strategy has 10 adjustable parameters, it's almost certainly curve-fit. The best strategies are robust across a range of parameter values." },
                { mistake: "Survivorship bias in data", fix: "Use databases that include delisted and bankrupt companies. Testing only on stocks that survived to today inflates returns by 1-3% annually." },
                { mistake: "Look-ahead bias", fix: "Ensure your strategy only uses information available at the time of the trade. You can't use today's close price to decide to buy at today's open." },
                { mistake: "Ignoring transaction costs", fix: "Include commissions and at least 0.1% slippage per side. A strategy with 0.2% average gain per trade becomes a loser with costs." },
                { mistake: "Too few trades for significance", fix: "You need at least 100 trades (ideally 200+) for backtesting results to be statistically meaningful. Strategies with 20 trades prove nothing." },
                { mistake: "Cherry-picking the test period", fix: "Test across multiple market regimes — bull markets, bear markets, and sideways periods. A strategy that only works in bull markets isn't robust." },
                { mistake: "Peeking at out-of-sample data", fix: "Once you look at OOS data and adjust your strategy, that data becomes in-sample. You only get one shot at a clean OOS test." },
              ].map((item, i) => (
                <Card key={i} className="bg-slate-800/50 border-slate-700/50">
                  <CardContent className="pt-4">
                    <div className="flex items-start gap-3 mb-2">
                      <XCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                      <p className="text-white font-medium text-sm">{item.mistake}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                      <p className="text-slate-300 text-sm">{item.fix}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Backtesting Tools */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-cyan-400" />
              Backtesting Tools Comparison
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-700/50 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-slate-800">
                    <th className="text-left py-3 px-4 text-slate-300 font-semibold">Tool</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-semibold">Cost</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-semibold">Best For</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-semibold">Skill Level</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { tool: "TradingView (Pine Script)", cost: "Free-$60/mo", best: "Visual backtesting, strategy alerts, sharing with community", skill: "Beginner-Intermediate" },
                    { tool: "Python (pandas + backtrader)", cost: "Free", best: "Custom strategies, large datasets, professional-grade analysis", skill: "Intermediate-Advanced" },
                    { tool: "Excel / Google Sheets", cost: "Free", best: "Simple strategies, manual verification, learning the concepts", skill: "Beginner" },
                    { tool: "AmiBroker", cost: "$279 one-time", best: "Fast portfolio-level backtesting, exploration/screening", skill: "Intermediate" },
                    { tool: "QuantConnect", cost: "Free-$20/mo", best: "Cloud-based algo trading, multi-asset, live trading integration", skill: "Advanced" },
                  ].map((row, i) => (
                    <tr key={i} className="border-t border-slate-700/50">
                      <td className="py-3 px-4 text-white font-medium">{row.tool}</td>
                      <td className="py-3 px-4 text-green-400">{row.cost}</td>
                      <td className="py-3 px-4 text-slate-300">{row.best}</td>
                      <td className="py-3 px-4 text-slate-400">{row.skill}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Interpreting Results */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">What Good Backtest Results Look Like</h2>
            <Card className="bg-green-500/5 border-green-500/20">
              <CardContent className="pt-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { metric: "Win Rate", good: ">50% for mean reversion, >40% for trend following" },
                    { metric: "Profit Factor", good: ">1.5 (above 2.0 is excellent)" },
                    { metric: "Sharpe Ratio", good: ">1.0 (above 2.0 is exceptional)" },
                    { metric: "Max Drawdown", good: "<20% of account" },
                    { metric: "Number of Trades", good: ">100 (ideally 200+)" },
                    { metric: "OOS vs IS Consistency", good: "OOS results within 20-30% of IS results" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-white text-sm">{item.metric}</span>
                        <p className="text-xs text-slate-400">{item.good}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <p className="text-sm text-slate-400 mt-4">
              See real backtest results for all 8 strategies on our <Link href="/backtest-results" className="text-blue-400 hover:text-blue-300 transition">Backtest Results page</Link>.
            </p>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-xl p-8 border border-blue-500/30 text-center">
            <h3 className="text-2xl font-bold text-white mb-3">See Backtesting in Action</h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Every strategy on this site has been backtested following the methodology described above. Explore the results and download Pine Script code to run your own backtests.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/backtest-results" className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-3 px-6 rounded-lg transition-all">
                View Backtest Results <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/" className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-6 rounded-lg transition-all">
                Explore All Strategies <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </article>
      </main>
      <Footer />

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Backtest a Trading Strategy",
            description: "Complete step-by-step guide to backtesting a trading strategy with historical data.",
            step: [
              { "@type": "HowToStep", name: "Define Your Strategy Rules", text: "Write down every entry, exit, and risk management rule in mechanical, unambiguous terms." },
              { "@type": "HowToStep", name: "Select Your Data Source", text: "Choose clean, adjusted historical data that accounts for splits, dividends, and delistings." },
              { "@type": "HowToStep", name: "Split Into In-Sample and Out-of-Sample", text: "Divide data 70/30 for development and validation." },
              { "@type": "HowToStep", name: "Include Realistic Trading Costs", text: "Add commissions (if applicable) and 0.1-0.2% slippage per side." },
              { "@type": "HowToStep", name: "Run the Backtest", text: "Execute strategy rules mechanically across in-sample data." },
              { "@type": "HowToStep", name: "Evaluate Performance Metrics", text: "Analyze win rate, profit factor, Sharpe ratio, max drawdown, and number of trades." },
              { "@type": "HowToStep", name: "Validate on Out-of-Sample Data", text: "Run finalized strategy on untouched data to confirm the edge is real." },
              { "@type": "HowToStep", name: "Paper Trade Before Going Live", text: "Paper trade for 1-3 months to verify real-time execution." },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "How to Backtest a Trading Strategy — Complete Step-by-Step Guide",
            author: { "@type": "Organization", name: "TopTradingStrategy.com" },
            publisher: { "@type": "Organization", name: "TopTradingStrategy.com" },
            datePublished: "2026-01-25",
            dateModified: "2026-03-01",
            mainEntityOfPage: "https://toptradingstrategy.com/how-to-backtest",
          }),
        }}
      />
    </div>
  );
}
