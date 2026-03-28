import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { strategies } from "@/data/strategies";
import { CheckCircle, ArrowRight, Code, BookOpen, Zap, AlertTriangle } from "lucide-react";
import Footer from "@/components/Footer";

const codeExamples = {
  basic: `//@version=5
indicator("My First Indicator", overlay=true)

// Calculate a 20-period Simple Moving Average
sma20 = ta.sma(close, 20)

// Calculate a 50-period Simple Moving Average
sma50 = ta.sma(close, 50)

// Plot the moving averages on the chart
plot(sma20, color=color.blue, linewidth=2, title="SMA 20")
plot(sma50, color=color.red, linewidth=2, title="SMA 50")

// Color the background when SMA20 crosses above SMA50
bgcolor(ta.crossover(sma20, sma50) ? color.new(color.green, 90) : na)`,

  rsi2: `//@version=5
strategy("RSI(2) Mean Reversion", overlay=true,
         default_qty_type=strategy.percent_of_equity,
         default_qty_value=10)

// Inputs
rsiLength = input.int(2, "RSI Period", minval=1)
rsiOversold = input.int(10, "RSI Buy Threshold", minval=1, maxval=50)
rsiOverbought = input.int(50, "RSI Sell Threshold", minval=50, maxval=100)
smaLength = input.int(200, "Trend Filter SMA", minval=50)

// Calculations
rsiValue = ta.rsi(close, rsiLength)
sma200 = ta.sma(close, smaLength)

// Entry: RSI(2) below threshold AND price above 200 SMA
longCondition = rsiValue < rsiOversold and close > sma200

// Exit: RSI(2) above sell threshold
exitCondition = rsiValue > rsiOverbought

// Execute trades
if longCondition
    strategy.entry("Long", strategy.long)

if exitCondition
    strategy.close("Long")

// Plot indicators
plot(sma200, color=color.orange, linewidth=2, title="200 SMA")
plotshape(longCondition, style=shape.triangleup,
          location=location.belowbar, color=color.green,
          size=size.small, title="Buy Signal")`,

  bollingerBands: `//@version=5
strategy("Bollinger Bands Mean Reversion", overlay=true,
         default_qty_type=strategy.percent_of_equity,
         default_qty_value=10)

// Inputs
bbLength = input.int(20, "BB Period")
bbMult = input.float(2.0, "BB Standard Deviations")

// Calculate Bollinger Bands
basis = ta.sma(close, bbLength)
dev = bbMult * ta.stdev(close, bbLength)
upper = basis + dev
lower = basis - dev

// Entry: Price closes back inside lower band
// (was below yesterday, now above)
wasBelow = close[1] < lower[1]
nowInside = close > lower
longCondition = wasBelow and nowInside

// Exit: Price reaches the middle band (basis)
exitCondition = close >= basis

if longCondition
    strategy.entry("Long", strategy.long)

if exitCondition
    strategy.close("Long")

// Plot bands
plot(basis, color=color.orange, title="Basis")
plot(upper, color=color.red, title="Upper Band")
plot(lower, color=color.green, title="Lower Band")
fill(plot(upper), plot(lower), color=color.new(color.blue, 95))`
};

export default function PineScriptTutorial() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Pine Script Tutorial for Beginners — Learn TradingView Scripting (2026 Guide)"
        description="Complete Pine Script tutorial for beginners. Learn to code trading strategies and indicators on TradingView with real examples including RSI(2) mean reversion and Bollinger Bands. Copy-paste ready code."
        canonicalPath="/pine-script-tutorial"
        type="article"
        keywords="Pine Script tutorial, TradingView Pine Script, learn Pine Script, Pine Script for beginners, Pine Script strategy, Pine Script indicator, TradingView coding, automated trading TradingView, Pine Script examples"
      />
      <Navigation />

      <main className="container py-10 max-w-4xl">
        <Breadcrumbs items={[
          { label: "Resources" },
          { label: "Pine Script Tutorial" }
        ]} />

        <article>
          <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
            <span>Published: February 5, 2026</span>
            <span>&bull;</span>
            <span>Last Updated: March 2026</span>
            <span>&bull;</span>
            <span>By TopTradingStrategy.com Research Team</span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 flex items-center gap-3">
            <Code className="w-10 h-10 text-blue-400 flex-shrink-0" />
            Pine Script Tutorial for Beginners
          </h1>
          <p className="text-lg text-slate-300 mb-8 leading-relaxed">
            <strong>Pine Script</strong> is TradingView's built-in programming language for creating custom indicators and automated <Link href="/trading-strategy-vs-setup" className="text-blue-400 hover:text-blue-300">trading strategies</Link>. In this tutorial, you'll learn the fundamentals of Pine Script from scratch — no coding experience required. By the end, you'll be able to code, <Link href="/how-to-backtest" className="text-blue-400 hover:text-blue-300">backtest</Link>, and automate any of the strategies featured on this site.
          </p>

          {/* What is Pine Script */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-blue-400" />
              What Is Pine Script?
            </h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              Pine Script is TradingView's proprietary scripting language, purpose-built for creating technical analysis tools. It powers the majority of community-created indicators on TradingView (over 100,000+). Unlike general-purpose languages like Python, Pine Script is designed specifically for financial chart analysis, making it much simpler to write trading logic.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: "Indicators", desc: "Visual tools plotted on charts (moving averages, RSI, custom signals). Use indicator() declaration." },
                { title: "Strategies", desc: "Backtestable trading systems with entry/exit logic. Use strategy() declaration. Shows hypothetical P&L." },
                { title: "Libraries", desc: "Reusable code packages that can be imported into other scripts." },
                { title: "Alerts", desc: "Set up notifications that trigger when your custom conditions are met — even without coding a full strategy." },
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

          {/* Getting Started */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">Getting Started: Your First Pine Script</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              Follow these steps to open the Pine Script editor and run your first script:
            </p>
            <div className="space-y-3 mb-6">
              {[
                "Go to TradingView.com and open any chart (SPY is a good starting point)",
                "Click the 'Pine Editor' tab at the bottom of the screen",
                "Delete any existing code in the editor",
                "Paste the code below and click 'Add to Chart'",
                "You'll see two moving averages plotted on your chart — that's your first indicator!"
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0 text-sm font-bold">{i + 1}</span>
                  <p className="text-sm text-slate-300 pt-1">{step}</p>
                </div>
              ))}
            </div>

            <Card className="bg-slate-900/80 border-slate-700/50 overflow-hidden">
              <CardHeader className="pb-2 border-b border-slate-700/50">
                <CardTitle className="text-sm text-slate-400 flex items-center gap-2">
                  <Code className="w-4 h-4" />
                  Your First Indicator — Dual Moving Average
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <pre className="text-xs text-slate-300 font-mono overflow-x-auto leading-relaxed whitespace-pre">{codeExamples.basic}</pre>
              </CardContent>
            </Card>
          </section>

          {/* Key Concepts */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Zap className="w-6 h-6 text-cyan-400" />
              Essential Pine Script Concepts
            </h2>
            <div className="space-y-6">
              {[
                {
                  title: "Variables and Data Types",
                  content: "Pine Script has a few core data types: int (whole numbers), float (decimals), bool (true/false), string (text), and color. Variables are declared with the = operator. Pine Script also has special series types — close, open, high, low, volume — that contain the value at each bar on the chart.",
                  code: `// Price data (built-in series)
currentClose = close      // Today's close
yesterdayClose = close[1]  // Yesterday's close (offset by 1)
twoDaysAgo = close[2]     // Two days ago

// Custom variables
riskPercent = 1.0
stopDistance = high - low
positionSize = 10000 * (riskPercent / 100) / stopDistance`
                },
                {
                  title: "Built-in Functions (ta. namespace)",
                  content: "Pine Script includes a comprehensive library of technical analysis functions under the ta. namespace. These are pre-built, optimized calculations for common indicators.",
                  code: `// Moving Averages
sma20 = ta.sma(close, 20)     // Simple Moving Average
ema9 = ta.ema(close, 9)       // Exponential Moving Average

// Oscillators
rsiValue = ta.rsi(close, 14)  // Relative Strength Index
[macdLine, signalLine, hist] = ta.macd(close, 12, 26, 9)

// Volatility
atrValue = ta.atr(14)         // Average True Range
[upper, basis, lower] = ta.bb(close, 20, 2) // Bollinger Bands

// Crossovers
bullCross = ta.crossover(sma20, ta.sma(close, 50))  // Golden cross
bearCross = ta.crossunder(sma20, ta.sma(close, 50))  // Death cross`
                },
                {
                  title: "Conditional Logic (if/else)",
                  content: "Use if statements to execute code only when specific conditions are met. This is how you define entry and exit rules in your strategies.",
                  code: `// Simple condition
isOversold = ta.rsi(close, 2) < 10
isAboveSMA = close > ta.sma(close, 200)

// Combined conditions with 'and' / 'or'
buySignal = isOversold and isAboveSMA
sellSignal = ta.rsi(close, 2) > 50 or barssince(buySignal) > 5

// Conditional execution
if buySignal
    strategy.entry("Long", strategy.long)

if sellSignal
    strategy.close("Long")`
                },
                {
                  title: "Plotting and Visualization",
                  content: "Pine Script provides multiple ways to visualize data on charts. Use plot() for line charts, plotshape() for signals, bgcolor() for highlighting, and fill() for shading areas between lines.",
                  code: `// Line plots
plot(ta.sma(close, 200), color=color.orange, linewidth=2)

// Signal markers
plotshape(buySignal, style=shape.triangleup,
          location=location.belowbar, color=color.green)
plotshape(sellSignal, style=shape.triangledown,
          location=location.abovebar, color=color.red)

// Background highlighting
bgcolor(isOversold ? color.new(color.green, 90) : na)

// Info table
var table t = table.new(position.top_right, 2, 1)
table.cell(t, 0, 0, "RSI: " + str.tostring(ta.rsi(close, 2), "#.0"))`
                },
                {
                  title: "Strategy Functions",
                  content: "To create backtestable strategies, use the strategy.* functions. These tell TradingView's backtester when to buy, sell, and how to manage positions.",
                  code: `// Open a long position
strategy.entry("Long", strategy.long)

// Open a short position
strategy.entry("Short", strategy.short)

// Close a specific position by name
strategy.close("Long")

// Exit with profit target and stop loss
strategy.exit("Exit", "Long",
    profit = entryPrice * 0.02 / syminfo.mintick,  // 2% target
    loss = entryPrice * 0.01 / syminfo.mintick)     // 1% stop

// Close all positions
strategy.close_all()`
                }
              ].map((concept, i) => (
                <div key={i}>
                  <h3 className="text-lg font-bold text-white mb-2">{concept.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-3">{concept.content}</p>
                  <Card className="bg-slate-900/80 border-slate-700/50 overflow-hidden">
                    <CardContent className="pt-4 pb-4">
                      <pre className="text-xs text-slate-300 font-mono overflow-x-auto leading-relaxed whitespace-pre">{concept.code}</pre>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </section>

          {/* Full Strategy Example: RSI(2) */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">Complete Strategy Example: RSI(2) Mean Reversion</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              Here's a complete, copy-paste ready implementation of the <Link href="/strategy/rsi-2-mean-reversion" className="text-blue-400 hover:text-blue-300">RSI(2) Mean Reversion strategy</Link>. This code is ready to paste into TradingView's Pine Editor and backtest immediately.
            </p>
            <Card className="bg-slate-900/80 border-slate-700/50 overflow-hidden mb-4">
              <CardHeader className="pb-2 border-b border-slate-700/50">
                <CardTitle className="text-sm text-green-400 flex items-center gap-2">
                  <Code className="w-4 h-4" />
                  RSI(2) Mean Reversion — Complete Pine Script Strategy
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <pre className="text-xs text-slate-300 font-mono overflow-x-auto leading-relaxed whitespace-pre">{codeExamples.rsi2}</pre>
              </CardContent>
            </Card>
            <div className="bg-blue-500/5 border border-blue-500/20 rounded-lg p-4">
              <p className="text-sm text-slate-300"><Zap className="w-4 h-4 text-blue-400 inline mr-1" /><strong>How to use:</strong> Paste this into TradingView's Pine Editor, click "Add to Chart," then open the "Strategy Tester" tab to see backtested results. Adjust the inputs (RSI threshold, SMA length) to see how performance changes.</p>
            </div>
          </section>

          {/* Second Example: Bollinger Bands */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">Complete Strategy Example: Bollinger Bands Mean Reversion</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              Here's the <Link href="/strategy/bollinger-bands-mean-reversion" className="text-blue-400 hover:text-blue-300">Bollinger Bands Mean Reversion strategy</Link> coded in Pine Script. This demonstrates using the built-in ta.bb() function and the "close back inside" entry logic.
            </p>
            <Card className="bg-slate-900/80 border-slate-700/50 overflow-hidden">
              <CardHeader className="pb-2 border-b border-slate-700/50">
                <CardTitle className="text-sm text-green-400 flex items-center gap-2">
                  <Code className="w-4 h-4" />
                  Bollinger Bands Mean Reversion — Complete Pine Script Strategy
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <pre className="text-xs text-slate-300 font-mono overflow-x-auto leading-relaxed whitespace-pre">{codeExamples.bollingerBands}</pre>
              </CardContent>
            </Card>
          </section>

          {/* Common Mistakes */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-yellow-400" />
              Common Pine Script Mistakes
            </h2>
            <div className="space-y-3">
              {[
                { mistake: "Using strategy.exit() without matching entry name", fix: "The first argument of strategy.exit() must exactly match the entry ID used in strategy.entry(). If your entry is \"Long\", your exit must reference \"Long\"." },
                { mistake: "Confusing indicator() with strategy()", fix: "indicator() scripts can't use strategy.entry/exit functions. If you want backtesting, you must use strategy() as your declaration." },
                { mistake: "Not accounting for repainting", fix: "Using close in real-time can repaint because the current bar's close changes until the bar closes. Use close[1] or add confirmed=true to barstate checks for reliable signals." },
                { mistake: "Over-optimizing in the Strategy Tester", fix: "TradingView makes it easy to tweak inputs until results look perfect. This is curve fitting. Test with default parameters first, then verify on different timeframes and instruments." },
                { mistake: "Ignoring commission and slippage settings", fix: "In your strategy() declaration, add commission_type and slippage parameters. Without these, backtested results will be unrealistically optimistic." },
              ].map((item, i) => (
                <Card key={i} className="bg-slate-800/50 border-slate-700/50">
                  <CardContent className="pt-4">
                    <p className="text-white font-medium text-sm mb-1">Mistake: {item.mistake}</p>
                    <p className="text-sm text-slate-400"><CheckCircle className="w-3.5 h-3.5 text-green-400 inline mr-1" />{item.fix}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Strategy Code for All 8 */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">Get Pine Script Code for All 8 Strategies</h2>
            <p className="text-slate-300 mb-4">
              Each strategy on this site includes Pine Script code templates. Visit any strategy page for the complete implementation:
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {strategies.map(s => (
                <Link key={s.slug} href={`/strategy/${s.slug}`} className="group">
                  <Card className="bg-slate-800/30 border-slate-700/30 hover:border-blue-500/30 transition">
                    <CardContent className="pt-3 pb-3 flex items-center justify-between">
                      <span className="text-sm text-slate-300 group-hover:text-blue-400 transition">{s.name}</span>
                      <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-blue-400 transition" />
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-xl p-8 border border-blue-500/30 text-center">
            <h3 className="text-2xl font-bold text-white mb-3">Ready to Backtest Your Strategy?</h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Now that you know Pine Script basics, learn the proper methodology for validating your strategies with historical data.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/how-to-backtest" className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-3 px-6 rounded-lg transition-all">
                How to Backtest <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/backtest-results" className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-6 rounded-lg transition-all">
                View Our Backtest Results <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </article>
      </main>
      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article",
        headline: "Pine Script Tutorial for Beginners — Learn TradingView Scripting",
        author: { "@type": "Organization", name: "TopTradingStrategy.com" },
        publisher: { "@type": "Organization", name: "TopTradingStrategy.com" },
        datePublished: "2026-02-05", dateModified: "2026-03-01",
        mainEntityOfPage: "https://toptradingstrategy.com/pine-script-tutorial",
      }) }} />
    </div>
  );
}
