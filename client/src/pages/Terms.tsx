import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { strategies } from "@/data/strategies";
import { AlertTriangle } from "lucide-react";
import Footer from "@/components/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Terms of Service & Disclaimer — TopTradingStrategy.com"
        description="Terms of service, financial disclaimer, and risk disclosure for TopTradingStrategy.com. Important legal information about our trading education content."
        canonicalPath="/terms"
        robots="noindex, follow"
      />
      <Navigation />

      <main className="container py-10 max-w-3xl">
        <Breadcrumbs items={[{ label: "Terms of Service" }]} />

        <h1 className="text-4xl font-bold text-white mb-2">Terms of Service & Financial Disclaimer</h1>
        <p className="text-sm text-slate-500 mb-8">Last Updated: March 1, 2026</p>

        {/* Prominent Risk Warning */}
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-6 mb-10">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-yellow-400 mt-0.5 flex-shrink-0" />
            <div>
              <h2 className="text-lg font-bold text-yellow-300 mb-2">Important Risk Disclosure</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                <strong>Trading stocks, options, futures, and other financial instruments involves substantial risk of loss and is not suitable for all investors.</strong> Past performance, whether actual or indicated by historical tests of strategies, is not indicative of future results. You should not assume that any information or strategy presented on this website will result in profits. You could lose some or all of your invested capital. Do not trade with money you cannot afford to lose.
              </p>
            </div>
          </div>
        </div>

        <div className="prose-custom space-y-8">
          <section>
            <h2 className="text-xl font-bold text-white mb-3">1. Acceptance of Terms</h2>
            <p className="text-slate-300 leading-relaxed">
              By accessing and using TopTradingStrategy.com (the "Site"), you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, you must not use the Site. We reserve the right to modify these terms at any time, and your continued use of the Site constitutes acceptance of any changes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">2. Educational Purpose Only</h2>
            <p className="text-slate-300 leading-relaxed">
              All content on this Site, including but not limited to trading strategies, backtesting results, performance data, Pine Script code, trader profiles, guides, and articles, is provided for <strong>educational and informational purposes only</strong>. Nothing on this Site constitutes:
            </p>
            <ul className="list-disc list-inside space-y-1 text-slate-300 ml-4 mt-3">
              <li>Investment advice or a recommendation to buy or sell any security</li>
              <li>Financial planning or wealth management advice</li>
              <li>Tax, legal, or accounting advice</li>
              <li>An offer to sell or a solicitation of an offer to buy any security</li>
              <li>A guarantee or promise of any specific investment outcome</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">3. Not a Registered Investment Advisor</h2>
            <p className="text-slate-300 leading-relaxed">
              TopTradingStrategy.com is <strong>not</strong> a registered investment advisor, broker-dealer, financial analyst, or financial planner. We do not manage money, execute trades, or provide personalized investment recommendations. The operators of this Site do not hold any securities licenses. Always consult with a qualified, licensed financial professional before making any investment decisions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">4. Backtesting Disclaimer</h2>
            <p className="text-slate-300 leading-relaxed mb-3">
              Backtested performance results presented on this Site have significant limitations:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-300 ml-4">
              <li><strong>Hypothetical results:</strong> Backtested results are hypothetical, not actual trading. No representation is made that any account will or is likely to achieve profits or losses similar to those shown.</li>
              <li><strong>Hindsight bias:</strong> Backtested strategies are designed with the benefit of hindsight and may not perform similarly in real-time trading conditions.</li>
              <li><strong>Market conditions change:</strong> Historical market conditions may not repeat. Strategies that worked in the past may not work in the future.</li>
              <li><strong>Execution differences:</strong> Actual trading involves slippage, partial fills, and execution delays that backtests can only approximate.</li>
              <li><strong>Survivorship bias:</strong> While we attempt to account for delisted securities, some survivorship bias may remain in the data.</li>
              <li><strong>Data quality:</strong> While we use high-quality data sources, errors in historical data can affect backtesting results.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">5. Risk of Trading</h2>
            <p className="text-slate-300 leading-relaxed">
              Trading financial instruments involves a high level of risk. You should be aware of the following:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-300 ml-4 mt-3">
              <li>You can lose some or all of your investment capital</li>
              <li>Leveraged products (margin, options, futures) amplify both gains and losses</li>
              <li>Day trading and short-term trading involve additional risks including pattern day trader requirements</li>
              <li>Market gaps, flash crashes, and extreme volatility events can cause losses beyond your stop loss</li>
              <li>Past performance of any trading strategy does not guarantee future results</li>
              <li>The strategies presented on this Site have been backtested but have not necessarily been traded with real money by the site operators</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">6. No Guarantee of Results</h2>
            <p className="text-slate-300 leading-relaxed">
              We make no representation, warranty, or guarantee that you will achieve any particular result from using the information or strategies on this Site. The win rates, profit factors, and other metrics shown are based on historical backtesting and may not be achievable in live trading. Individual results will vary based on account size, execution quality, market conditions, emotional discipline, and other factors.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">7. Third-Party Content and Links</h2>
            <p className="text-slate-300 leading-relaxed">
              This Site contains links to third-party websites, books, tools, and resources. These links are provided for convenience and educational purposes only. We do not endorse, control, or take responsibility for the content, products, or services offered by third parties. Any reliance on third-party content is at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">8. Intellectual Property</h2>
            <p className="text-slate-300 leading-relaxed">
              All content on this Site, including text, graphics, code, and design, is the property of TopTradingStrategy.com or its content creators and is protected by copyright law. You may not reproduce, distribute, or create derivative works from our content without prior written permission. Pine Script code samples are provided for personal, educational use only and may not be resold or redistributed.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">9. Limitation of Liability</h2>
            <p className="text-slate-300 leading-relaxed">
              To the fullest extent permitted by law, TopTradingStrategy.com, its operators, authors, and contributors shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising from your use of the Site or any information provided on the Site. This includes, without limitation, damages for loss of profits, data, goodwill, or other intangible losses, even if we have been advised of the possibility of such damages. Your sole remedy for dissatisfaction with the Site is to stop using it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">10. Indemnification</h2>
            <p className="text-slate-300 leading-relaxed">
              You agree to indemnify and hold harmless TopTradingStrategy.com, its operators, and contributors from any claims, losses, liabilities, damages, costs, and expenses (including legal fees) arising from your use of the Site, your violation of these Terms, or your violation of any rights of a third party.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">11. Governing Law</h2>
            <p className="text-slate-300 leading-relaxed">
              These Terms of Service shall be governed by and construed in accordance with applicable laws. Any disputes arising from these Terms or your use of the Site shall be resolved through binding arbitration or in the courts of competent jurisdiction.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">12. Contact</h2>
            <p className="text-slate-300 leading-relaxed">
              For questions about these Terms, contact us at:<br />
              <span className="text-blue-400">contact@toptradingstrategy.com</span>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
