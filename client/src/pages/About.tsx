import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { Card, CardContent } from "@/components/ui/card";
import { strategies } from "@/data/strategies";
import { Shield, BarChart3, BookOpen, Users, CheckCircle, Target } from "lucide-react";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="About TopTradingStrategy.com — Our Mission, Methodology & Editorial Standards"
        description="TopTradingStrategy.com is dedicated to providing traders with proven, backtested trading strategies. Learn about our research methodology, editorial standards, and commitment to quantitative trading education."
        canonicalPath="/about"
        type="website"
        keywords="about top trading strategy, trading education, backtested strategies, quantitative trading research, trading methodology"
      />
      <Navigation />

      <main className="container py-10 max-w-4xl">
        <Breadcrumbs items={[{ label: "About" }]} />

        <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
          About TopTradingStrategy.com
        </h1>
        <p className="text-lg text-slate-300 mb-10 leading-relaxed">
          We are a team of quantitative trading researchers and educators dedicated to one mission: making proven, backtested trading strategies accessible to every trader. No hype, no guru worship, no black-box systems — just transparent, data-driven strategies with verifiable track records.
        </p>

        {/* Mission */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Target className="w-6 h-6 text-blue-400" />
            Our Mission
          </h2>
          <p className="text-slate-300 leading-relaxed mb-4">
            The trading education industry is filled with unverifiable claims, expensive courses, and strategies that have never been rigorously tested. We believe traders deserve better. Every strategy on TopTradingStrategy.com has been:
          </p>
          <ul className="space-y-3 mb-4">
            {[
              "Backtested across 10+ years of historical market data",
              "Validated with realistic commissions, slippage, and market conditions",
              "Documented with complete, reproducible entry and exit rules",
              "Provided with Pine Script code so you can verify results yourself on TradingView",
              "Explained with context — who created it, when it works, and when it fails",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-slate-300">
                <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Methodology */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-cyan-400" />
            Our Research Methodology
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: "Data Quality", desc: "We use adjusted daily price data from reputable providers, accounting for splits, dividends, and delistings to eliminate survivorship bias." },
              { title: "Realistic Assumptions", desc: "All backtests include 0.1-0.2% slippage, realistic commission structures, and account for the bid-ask spread on entries and exits." },
              { title: "Out-of-Sample Testing", desc: "Strategies are developed on one period of data and validated on a separate, untouched period to confirm the edge is not curve-fitted." },
              { title: "Transparent Reporting", desc: "We report win rate, profit factor, Sharpe ratio, maximum drawdown, and number of trades — not just cherry-picked metrics." },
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

        {/* Editorial Standards */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-purple-400" />
            Editorial Standards
          </h2>
          <div className="space-y-4">
            {[
              { title: "Evidence-Based Content", desc: "Every claim we make about strategy performance is backed by backtesting data. We never publish strategies based on anecdotal evidence, gut feeling, or unverified third-party claims." },
              { title: "Full Disclosure", desc: "We clearly state the limitations and risks of each strategy. We tell you when a strategy fails (bear markets, low volatility environments) as prominently as when it succeeds." },
              { title: "No Conflicts of Interest", desc: "We do not sell signals, manage money, or receive compensation from brokers for recommending specific trading platforms. Our revenue comes from advertising and educational content." },
              { title: "Regular Updates", desc: "Strategies and backtesting data are reviewed periodically to ensure they remain valid in current market conditions. We clearly date all content and note when updates occur." },
            ].map((item, i) => (
              <div key={i} className="bg-slate-800/30 p-4 rounded-lg border border-slate-700/30">
                <h3 className="font-semibold text-white text-sm mb-1">{item.title}</h3>
                <p className="text-sm text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Who We Serve */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Users className="w-6 h-6 text-green-400" />
            Who This Site Is For
          </h2>
          <p className="text-slate-300 leading-relaxed mb-4">
            TopTradingStrategy.com serves traders at all levels who believe in a quantitative, systematic approach to the markets:
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { title: "Beginners", desc: "Traders looking for their first proven strategy with clear rules to follow. Start with RSI(2) or IBS — both are simple and well-documented." },
              { title: "Intermediate", desc: "Experienced traders wanting to add backtested strategies to their toolkit. Compare performance data and find strategies that complement your existing approach." },
              { title: "Quantitative", desc: "Data-driven traders who want to verify everything themselves. Download Pine Script code, run your own backtests, and customize parameters." },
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

        {/* Disclaimer */}
        <section className="mb-10">
          <Card className="bg-yellow-500/5 border-yellow-500/20">
            <CardContent className="pt-6">
              <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <Shield className="w-5 h-5 text-yellow-400" />
                Important Disclaimer
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-3">
                TopTradingStrategy.com provides educational content about trading strategies. We are not a registered investment advisor, broker-dealer, or financial planner. The information on this site is for educational and informational purposes only and should not be construed as investment advice.
              </p>
              <p className="text-sm text-slate-300 leading-relaxed mb-3">
                <strong>Past performance does not guarantee future results.</strong> All trading involves risk of loss, and you should only trade with capital you can afford to lose. The backtesting results presented are based on historical data and may not reflect future performance.
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                Always consult with a qualified financial advisor before making investment decisions. The strategies presented are tools for education — the responsibility for any trading decisions lies solely with you.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Contact */}
        <section className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Questions or Feedback?</h2>
          <p className="text-slate-400 mb-2">
            We welcome feedback from the trading community. If you have questions about our methodology, find an error in our data, or want to suggest a strategy for analysis, reach out to us.
          </p>
          <p className="text-slate-400">
            Email: <span className="text-blue-400">contact@toptradingstrategy.com</span>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
