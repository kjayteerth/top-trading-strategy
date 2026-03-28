import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { strategies } from "@/data/strategies";
import { Download, CheckCircle, BarChart3, BookOpen, Target, AlertTriangle, FileText, ArrowRight } from "lucide-react";
import { masterPdfUrl } from "@/data/strategies";
import Footer from "@/components/Footer";

export default function TradingJournal() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Best Trading Journal 2026 — Free Excel Template Download + Complete Guide"
        description="Download our free trading journal Excel template and learn how to track your trades effectively. Includes position sizing calculator, performance metrics, and strategy-specific tracking for day trading and swing trading."
        canonicalPath="/best-trading-journal"
        type="article"
        keywords="best trading journal, free trading journal template, trading journal Excel, how to keep a trading journal, day trading journal, swing trading journal, trade tracking spreadsheet, trading performance tracker"
      />
      <Navigation />

      <main className="container py-10 max-w-4xl">
        <Breadcrumbs items={[
          { label: "Resources" },
          { label: "Best Trading Journal" }
        ]} />

        <article>
          <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
            <span>Published: February 10, 2026</span>
            <span>&bull;</span>
            <span>Last Updated: March 2026</span>
            <span>&bull;</span>
            <span>By TopTradingStrategy.com Research Team</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Best Trading Journal: Why You Need One and How to Use It
          </h1>
          <p className="text-lg text-slate-300 mb-8 leading-relaxed">
            A <strong>trading journal</strong> is the single most underrated tool in a trader's arsenal. Every consistently profitable trader — from <Link href="/top-traders#mark-minervini" className="text-blue-400 hover:text-blue-300 transition">Mark Minervini</Link> to <Link href="/top-traders#paul-tudor-jones" className="text-blue-400 hover:text-blue-300 transition">Paul Tudor Jones</Link> — emphasizes the importance of tracking every trade. Yet most retail traders skip this step entirely. In this guide, we cover why journaling matters, what to track, and provide a <strong>free downloadable Excel template</strong>.
          </p>

          {/* Download CTA - Excel Template */}
          <section className="mb-10 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-xl p-8 border border-green-500/30">
            <div className="flex items-start gap-4">
              <FileText className="w-10 h-10 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-xl font-bold text-white mb-2">Free Trading Journal Excel Template</h2>
                <p className="text-slate-300 text-sm mb-4">
                  Download our comprehensive trading journal Excel spreadsheet. Includes pre-built formulas for win rate, profit factor, R-multiple tracking, strategy-specific performance, and monthly/weekly breakdowns. Compatible with Excel, Google Sheets, and LibreOffice.
                </p>
                <a
                  href={masterPdfUrl}
                  download
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-2.5 px-5 rounded-lg transition-all"
                >
                  <Download className="w-4 h-4" />
                  Download Trading Journal Template
                </a>
                <p className="text-xs text-slate-500 mt-2">Included in the Complete Trading Strategies Master Guide PDF</p>
              </div>
            </div>
          </section>

          {/* Why Journal */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-blue-400" />
              Why Every Trader Needs a Journal
            </h2>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Trading without a journal is like navigating without a map. You might get lucky for a while, but you'll never build the self-awareness and pattern recognition needed for long-term profitability. Here's why the best traders in the world swear by journaling:
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Identify What Actually Works",
                  desc: "Without data, you're guessing. A journal reveals which strategies, setups, timeframes, and market conditions produce your best results — and which ones are losing you money."
                },
                {
                  title: "Eliminate Emotional Trading",
                  desc: "Journaling forces you to document your reasoning before entering a trade. When you review later, you'll spot emotional decisions (revenge trades, FOMO entries) and learn to avoid them."
                },
                {
                  title: "Improve Position Sizing",
                  desc: "By tracking your R-multiples (reward relative to risk), you'll discover whether you're sizing positions correctly and whether your risk management is actually protecting your capital."
                },
                {
                  title: "Accelerate Your Learning Curve",
                  desc: "Traders who journal consistently improve 2-3x faster than those who don't. The act of reviewing trades creates a feedback loop that accelerates skill development."
                },
                {
                  title: "Build Confidence in Your Edge",
                  desc: "When you have data showing your strategy has a 65% win rate over 200 trades, you can withstand a losing streak without abandoning your approach. Without data, doubt destroys discipline."
                },
                {
                  title: "Tax and Compliance",
                  desc: "A detailed trade log is invaluable for tax purposes, especially for active traders who elect mark-to-market or need to document trading as a business activity."
                },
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

          {/* What to Track */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Target className="w-6 h-6 text-purple-400" />
              What to Track in Your Trading Journal
            </h2>
            <p className="text-slate-300 mb-4 leading-relaxed">
              The most effective trading journals capture both quantitative data (numbers) and qualitative data (context and reasoning). Here's what to include for each trade:
            </p>

            <div className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-lg text-white">Essential Fields (Every Trade)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[
                      "Date and time of entry",
                      "Ticker symbol / instrument",
                      "Strategy used (e.g., RSI(2), VCP, Gap and Go)",
                      "Direction (long or short)",
                      "Entry price",
                      "Position size (shares / contracts)",
                      "Stop loss price",
                      "Profit target price",
                      "Exit price and date",
                      "P&L (profit or loss in dollars and %)",
                      "R-multiple (actual reward / initial risk)",
                      "Commissions and fees",
                    ].map((field, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-slate-300">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        {field}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-lg text-white">Advanced Fields (For Serious Improvement)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[
                      "Market conditions (trending, choppy, volatile)",
                      "Pre-trade thesis (why this trade?)",
                      "Screenshot of chart at entry",
                      "Emotional state (confident, anxious, revenge)",
                      "Execution quality (slippage, timing)",
                      "Post-trade review notes",
                      "What would you do differently?",
                      "Grade the trade (A/B/C/D)",
                    ].map((field, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-slate-300">
                        <CheckCircle className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                        {field}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Key Metrics */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-cyan-400" />
              Key Performance Metrics to Calculate
            </h2>
            <p className="text-slate-300 mb-4 leading-relaxed">
              Your journal should automatically calculate these key performance indicators. Our Excel template includes pre-built formulas for all of them:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-700/50 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-slate-800">
                    <th className="text-left py-3 px-4 text-slate-300 font-semibold">Metric</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-semibold">Formula</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-semibold">Good Benchmark</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { metric: "Win Rate", formula: "Winning trades / Total trades", benchmark: ">50% for mean reversion, >40% for trend following" },
                    { metric: "Profit Factor", formula: "Gross profit / Gross loss", benchmark: ">1.5 (above 2.0 is excellent)" },
                    { metric: "Average R-Multiple", formula: "Average (actual reward / initial risk)", benchmark: ">1.0R (meaning you make more than you risk)" },
                    { metric: "Expectancy", formula: "(Win% x Avg Win) - (Loss% x Avg Loss)", benchmark: "Positive = you have an edge" },
                    { metric: "Max Drawdown", formula: "Largest peak-to-trough decline", benchmark: "<20% of account" },
                    { metric: "Sharpe Ratio", formula: "(Returns - Risk-free) / Std Dev", benchmark: ">1.0 (above 2.0 is exceptional)" },
                    { metric: "Average Holding Period", formula: "Sum of holding days / Number of trades", benchmark: "Varies by strategy" },
                  ].map((row, i) => (
                    <tr key={i} className="border-t border-slate-700/50">
                      <td className="py-3 px-4 text-white font-medium">{row.metric}</td>
                      <td className="py-3 px-4 text-slate-300 font-mono text-xs">{row.formula}</td>
                      <td className="py-3 px-4 text-slate-400">{row.benchmark}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Journaling Approaches */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">Choosing Your Journaling Method</h2>
            <div className="space-y-4">
              {[
                {
                  title: "Spreadsheet (Excel / Google Sheets)",
                  pros: "Free, fully customizable, works offline, no data sharing",
                  cons: "Requires manual entry, no auto-import from broker",
                  best: "Best for: Traders who want full control and are comfortable with spreadsheets. Our free template makes this easy.",
                },
                {
                  title: "Dedicated Trading Journal Software",
                  pros: "Auto-imports trades from brokers, built-in analytics, chart screenshots",
                  cons: "Monthly subscription cost ($20-50/mo), data stored on third-party servers",
                  best: "Best for: Active day traders with 10+ trades per day who need automation. Examples: Tradervue, TraderSync, Edgewonk.",
                },
                {
                  title: "Physical Notebook",
                  pros: "No screen time, forces reflection, no tech required",
                  cons: "Can't calculate metrics automatically, hard to search, no backups",
                  best: "Best for: Swing traders with few trades per week who value the reflective process of writing by hand.",
                },
              ].map((method, i) => (
                <Card key={i} className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg text-white">{method.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-slate-300"><strong>Pros:</strong> {method.pros}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-slate-300"><strong>Cons:</strong> {method.cons}</p>
                    </div>
                    <p className="text-sm text-blue-400 italic">{method.best}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Tips */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">Tips for Consistent Journaling</h2>
            <div className="space-y-3">
              {[
                { title: "Journal immediately after each trade", desc: "Don't wait until the end of the day. Your memory of the setup, your reasoning, and your emotional state will fade quickly." },
                { title: "Do weekly reviews every weekend", desc: "Spend 30-60 minutes each weekend reviewing your trades from the past week. Look for patterns in your winners and losers." },
                { title: "Do monthly deep dives", desc: "At the end of each month, analyze your performance by strategy, by day of week, by market condition, and by position size. The insights will surprise you." },
                { title: "Grade your trades, not your P&L", desc: "A trade can be well-executed (A-grade) and still lose money. Focus on process quality, not outcome. Over time, good process leads to good outcomes." },
                { title: "Track your emotional state", desc: "Note whether you felt confident, anxious, greedy, or fearful. You'll discover that your best trades happen in certain emotional states — and your worst in others." },
                { title: "Start simple, add complexity later", desc: "Don't try to track 30 fields from day one. Start with the essentials (entry, exit, P&L, strategy) and add more fields as you develop the habit." },
              ].map((tip, i) => (
                <div key={i} className="flex items-start gap-3 bg-slate-800/30 p-4 rounded-lg border border-slate-700/30">
                  <span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold text-white text-sm mb-0.5">{tip.title}</h3>
                    <p className="text-sm text-slate-400">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Strategy CTA */}
          <section className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-xl p-8 border border-blue-500/30 text-center">
            <h3 className="text-2xl font-bold text-white mb-3">Need a Strategy to Journal?</h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Explore our 8 proven, backtested trading strategies. Each comes with clear entry/exit rules that make journaling straightforward — you'll always know which strategy generated each trade.
            </p>
            <Link href="/" className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-3 px-8 rounded-lg transition-all">
              Explore Trading Strategies
              <ArrowRight className="w-5 h-5" />
            </Link>
          </section>
        </article>
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Keep a Trading Journal",
            description: "Step-by-step guide to creating and maintaining an effective trading journal for day trading and swing trading.",
            step: [
              { "@type": "HowToStep", name: "Journal immediately after each trade", text: "Record entry, exit, P&L, and your reasoning while it's fresh." },
              { "@type": "HowToStep", name: "Track essential fields", text: "Date, ticker, strategy, direction, entry/exit prices, P&L, R-multiple, and commissions." },
              { "@type": "HowToStep", name: "Do weekly reviews", text: "Spend 30-60 minutes each weekend reviewing trades and identifying patterns." },
              { "@type": "HowToStep", name: "Calculate performance metrics", text: "Track win rate, profit factor, expectancy, max drawdown, and Sharpe ratio." },
              { "@type": "HowToStep", name: "Do monthly deep dives", text: "Analyze performance by strategy, day of week, market condition, and position size." },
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
            headline: "Best Trading Journal 2026 — Free Excel Template Download + Complete Guide",
            description: "Download our free trading journal Excel template and learn how to track your trades effectively.",
            author: { "@type": "Organization", name: "TopTradingStrategy.com" },
            publisher: { "@type": "Organization", name: "TopTradingStrategy.com" },
            datePublished: "2026-02-10",
            dateModified: "2026-03-01",
            mainEntityOfPage: "https://toptradingstrategy.com/best-trading-journal",
          }),
        }}
      />
    </div>
  );
}
