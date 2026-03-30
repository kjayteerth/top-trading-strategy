import { useParams } from "wouter";
import { Link } from "wouter";
import { getStrategyBySlug, strategies } from "@/data/strategies";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Download, FileText, Target, TrendingUp, AlertTriangle, BookOpen,
  BarChart3, Users, CheckCircle, XCircle, HelpCircle, ChevronRight, ArrowRight
} from "lucide-react";
import Footer from "@/components/Footer";

export default function StrategyPage() {
  const params = useParams<{ slug: string }>();
  const strategy = getStrategyBySlug(params.slug || "");

  if (!strategy) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navigation />
        <main className="container py-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Strategy Not Found</h2>
          <p className="text-slate-400 mb-6">The strategy you're looking for doesn't exist.</p>
          <Link href="/" className="text-blue-400 hover:text-blue-300 transition">Back to all strategies</Link>
        </main>
      </div>
    );
  }

  const relatedStrats = strategies.filter(s => strategy.relatedStrategies.includes(s.slug));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title={strategy.metaTitle}
        description={strategy.metaDescription}
        canonicalPath={`/strategy/${strategy.slug}`}
        type="article"
        keywords={`${strategy.name}, ${strategy.type} strategy, ${strategy.creator} trading strategy, backtested trading strategy, ${strategy.name} rules, ${strategy.name} Pine Script`}
      />
      <Navigation />

      <main className="container py-10">
        <Breadcrumbs items={[
          { label: "Strategies", href: "/#strategies" },
          { label: strategy.name }
        ]} />

        {/* Hero */}
        <section className="mb-10">
          <div className="flex flex-wrap items-start gap-3 mb-4">
            <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/50">{strategy.type}</Badge>
            <Badge className="bg-green-500/20 text-green-300 border-green-500/50">{strategy.difficulty}</Badge>
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/50">{strategy.winRate} Win Rate</Badge>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-3">{strategy.name}</h1>
          <p className="text-lg text-slate-300 mb-6 max-w-3xl">
            Developed by <strong>{strategy.creator}</strong> &mdash; {strategy.description}
          </p>

          {/* Cover Image */}
          {strategy.coverImage && (
            <img
              src={strategy.coverImage.src}
              alt={strategy.coverImage.alt}
              loading="eager"
              className="w-full rounded-xl mb-6 border border-slate-700/50 max-h-[300px] object-cover"
            />
          )}

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Win Rate", value: strategy.winRate, color: "text-green-400" },
              { label: "Avg Gain", value: strategy.avgGain, color: "text-blue-400" },
              { label: "Profit Factor", value: strategy.profitFactor, color: "text-purple-400" },
              { label: "Holding Period", value: strategy.holdingPeriod, color: "text-cyan-400" },
            ].map(stat => (
              <div key={stat.label} className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          {/* Main Content */}
          <div className="space-y-10">

            {/* History & Origins */}
            <section id="history">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-blue-400" />
                History & Development
              </h2>
              <p className="text-slate-300 leading-relaxed">{strategy.history}</p>
            </section>

            {/* How It Works */}
            <section id="how-it-works">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-cyan-400" />
                How the {strategy.name} Strategy Works
              </h2>
              <p className="text-slate-300 leading-relaxed">{strategy.howItWorks}</p>
            </section>

            {/* When to Use / When Not to Use */}
            <section id="when-to-use">
              <h2 className="text-2xl font-bold text-white mb-6">When to Use This Strategy</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-green-500/5 border-green-500/20">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-green-400 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5" />
                      Best Conditions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {strategy.whenToUse.map((item, i) => (
                        <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                          <ChevronRight className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                <Card className="bg-red-500/5 border-red-500/20">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-red-400 flex items-center gap-2">
                      <XCircle className="w-5 h-5" />
                      When to Avoid
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {strategy.whenNotToUse.map((item, i) => (
                        <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                          <ChevronRight className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Detailed Entry & Exit Rules */}
            <section id="rules">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Target className="w-6 h-6 text-purple-400" />
                Detailed Entry & Exit Rules
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-white">Entry Rules (Step-by-Step)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ol className="space-y-3">
                      {strategy.detailedEntry.map((step, i) => (
                        <li key={i} className="text-sm text-slate-300 flex items-start gap-3">
                          <span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">{i + 1}</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-white">Exit Rules</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ol className="space-y-3">
                      {strategy.detailedExit.map((step, i) => (
                        <li key={i} className="text-sm text-slate-300 flex items-start gap-3">
                          <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">{i + 1}</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Best Instruments */}
            <section id="instruments">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-blue-400" />
                Best Instruments for {strategy.name}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left py-3 px-4 text-slate-400 font-medium">Instrument</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-medium">Suitability</th>
                    </tr>
                  </thead>
                  <tbody>
                    {strategy.bestInstruments.map((item, i) => (
                      <tr key={i} className="border-b border-slate-700/50">
                        <td className="py-3 px-4 text-white font-medium">{item.instrument}</td>
                        <td className="py-3 px-4 text-slate-300">{item.suitability}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Who Recommends */}
            <section id="recommendations">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Users className="w-6 h-6 text-green-400" />
                Who Recommends This Strategy
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {strategy.whoRecommends.map((person, i) => (
                  <Card key={i} className="bg-slate-800/50 border-slate-700/50">
                    <CardContent className="pt-4">
                      <div className="font-semibold text-white mb-1">{person.name}</div>
                      <p className="text-sm text-slate-400">{person.context}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Risk Management */}
            <section id="risk-management">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-yellow-400" />
                Risk Management Guidelines
              </h2>
              <Card className="bg-yellow-500/5 border-yellow-500/20">
                <CardContent className="pt-6">
                  <ul className="space-y-3">
                    {strategy.riskManagement.map((item, i) => (
                      <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </section>

            {/* Common Mistakes */}
            <section id="mistakes">
              <h2 className="text-2xl font-bold text-white mb-4">Common Mistakes to Avoid</h2>
              <div className="space-y-3">
                {strategy.commonMistakes.map((mistake, i) => (
                  <div key={i} className="flex items-start gap-3 bg-slate-800/30 p-4 rounded-lg border border-slate-700/30">
                    <XCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-slate-300">{mistake}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section id="faq">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-blue-400" />
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {strategy.faq.map((item, i) => (
                  <Card key={i} className="bg-slate-800/50 border-slate-700/50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base text-white">{item.question}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-300 leading-relaxed">{item.answer}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Download CTA */}
            <section className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-xl p-8 border border-blue-500/30">
              <div className="flex items-start gap-4">
                <FileText className="w-10 h-10 text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Download the Complete {strategy.name} Guide</h3>
                  <p className="text-slate-300 text-sm mb-4">
                    Get the full implementation guide including Pine Script code, backtesting data, detailed checklists, and risk management templates.
                  </p>
                  <a
                    href={strategy.pdfUrl}
                    download
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-2.5 px-5 rounded-lg transition-all"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF Guide
                  </a>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Table of Contents */}
            <Card className="bg-slate-800/50 border-slate-700/50 sticky top-24">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-slate-400 uppercase tracking-wider">On This Page</CardTitle>
              </CardHeader>
              <CardContent>
                <nav className="space-y-1.5">
                  {[
                    { id: "history", label: "History & Development" },
                    { id: "how-it-works", label: "How It Works" },
                    { id: "when-to-use", label: "When to Use" },
                    { id: "rules", label: "Entry & Exit Rules" },
                    { id: "instruments", label: "Best Instruments" },
                    { id: "recommendations", label: "Who Recommends" },
                    { id: "risk-management", label: "Risk Management" },
                    { id: "mistakes", label: "Common Mistakes" },
                    { id: "faq", label: "FAQ" },
                  ].map(item => (
                    <a key={item.id} href={`#${item.id}`} className="block text-sm text-slate-400 hover:text-blue-400 transition py-1">
                      {item.label}
                    </a>
                  ))}
                </nav>
              </CardContent>
            </Card>

            {/* Related Strategies */}
            {relatedStrats.length > 0 && (
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-slate-400 uppercase tracking-wider">Related Strategies</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {relatedStrats.map(rs => (
                    <Link key={rs.slug} href={`/strategy/${rs.slug}`} className="flex items-center gap-2 text-sm text-slate-300 hover:text-blue-400 transition py-1.5">
                      <ArrowRight className="w-3 h-3" />
                      {rs.name}
                    </Link>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* All Strategies */}
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-slate-400 uppercase tracking-wider">All Strategies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5">
                {strategies.map(s => (
                  <Link
                    key={s.slug}
                    href={`/strategy/${s.slug}`}
                    className={`block text-sm py-1 transition ${s.slug === strategy.slug ? "text-blue-400 font-medium" : "text-slate-400 hover:text-white"}`}
                  >
                    {s.name}
                  </Link>
                ))}
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
      <Footer />

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: strategy.metaTitle,
            description: strategy.metaDescription,
            author: { "@type": "Organization", name: "TopTradingStrategy.com" },
            publisher: { "@type": "Organization", name: "TopTradingStrategy.com" },
            mainEntityOfPage: `https://toptradingstrategy.com/strategy/${strategy.slug}`,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: strategy.faq.map(f => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://toptradingstrategy.com/" },
              { "@type": "ListItem", position: 2, name: "Strategies", item: "https://toptradingstrategy.com/#strategies" },
              { "@type": "ListItem", position: 3, name: strategy.name, item: `https://toptradingstrategy.com/strategy/${strategy.slug}` },
            ],
          }),
        }}
      />
    </div>
  );
}
