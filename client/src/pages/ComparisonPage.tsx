import { useParams } from "wouter";
import { Link } from "wouter";
import { getComparisonBySlug, comparisons } from "@/data/comparisons";
import { strategies } from "@/data/strategies";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, ArrowRight, Scale, Lightbulb } from "lucide-react";
import Footer from "@/components/Footer";

export default function ComparisonPage() {
  const params = useParams<{ slug: string }>();
  const page = getComparisonBySlug(params.slug || "");

  if (!page) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navigation />
        <main className="container py-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Comparison Not Found</h2>
          <Link href="/" className="text-blue-400 hover:text-blue-300 transition">Back to Home</Link>
        </main>
      </div>
    );
  }

  const relatedStrats = strategies.filter(s => page.relatedStrategies.includes(s.slug));
  const otherComparisons = comparisons.filter(c => c.slug !== page.slug);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title={page.metaTitle}
        description={page.metaDescription}
        canonicalPath={`/compare/${page.slug}`}
        type="article"
        keywords={page.keywords}
      />
      <Navigation />

      <main className="container py-10 max-w-4xl">
        <Breadcrumbs items={[
          { label: "Compare" },
          { label: page.title }
        ]} />

        <article>
          <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
            <span>Published: February 2026</span>
            <span>&bull;</span>
            <span>Last Updated: March 2026</span>
            <span>&bull;</span>
            <span>By TopTradingStrategy.com Research Team</span>
          </div>

          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4 flex items-center gap-3">
            <Scale className="w-9 h-9 text-blue-400 flex-shrink-0" />
            {page.title}
          </h1>
          <p className="text-lg text-slate-300 mb-8 leading-relaxed">{page.intro}</p>

          {/* Comparison Table */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-4">Side-by-Side Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-700/50 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-slate-800">
                    <th className="text-left py-3 px-4 text-slate-300 font-semibold w-1/5">Aspect</th>
                    <th className="text-left py-3 px-4 text-blue-400 font-semibold w-2/5">{page.leftName}</th>
                    <th className="text-left py-3 px-4 text-cyan-400 font-semibold w-2/5">{page.rightName}</th>
                  </tr>
                </thead>
                <tbody>
                  {page.rows.map((row, i) => (
                    <tr key={i} className="border-t border-slate-700/50">
                      <td className="py-3 px-4 text-white font-medium">{row.aspect}</td>
                      <td className="py-3 px-4 text-slate-300">{row.left}</td>
                      <td className="py-3 px-4 text-slate-300">{row.right}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Pros and Cons */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-6">Pros and Cons</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Left */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-blue-400">{page.leftName}</h3>
                <Card className="bg-green-500/5 border-green-500/20">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-green-400">Pros</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {page.leftPros.map((p, i) => (
                        <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                <Card className="bg-red-500/5 border-red-500/20">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-red-400">Cons</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {page.leftCons.map((c, i) => (
                        <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Right */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-cyan-400">{page.rightName}</h3>
                <Card className="bg-green-500/5 border-green-500/20">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-green-400">Pros</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {page.rightPros.map((p, i) => (
                        <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                <Card className="bg-red-500/5 border-red-500/20">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-red-400">Cons</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {page.rightCons.map((c, i) => (
                        <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Verdict */}
          <section className="mb-10">
            <Card className="bg-blue-500/5 border-blue-500/20">
              <CardHeader>
                <CardTitle className="text-lg text-white flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-400" />
                  Our Verdict
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 leading-relaxed">{page.verdict}</p>
              </CardContent>
            </Card>
          </section>

          {/* Related Strategies */}
          {relatedStrats.length > 0 && (
            <section className="mb-10">
              <h2 className="text-xl font-bold text-white mb-4">Related Strategies</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {relatedStrats.map(s => (
                  <Link key={s.slug} href={`/strategy/${s.slug}`} className="group">
                    <Card className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition">
                      <CardContent className="pt-4 pb-4 flex items-center justify-between">
                        <div>
                          <span className="font-medium text-white text-sm group-hover:text-blue-400 transition">{s.name}</span>
                          <span className="text-xs text-slate-500 ml-2">{s.winRate} win rate</span>
                        </div>
                        <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-blue-400 transition" />
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Other Comparisons */}
          {otherComparisons.length > 0 && (
            <section className="mb-10">
              <h2 className="text-xl font-bold text-white mb-4">More Comparisons</h2>
              <div className="space-y-3">
                {otherComparisons.map(c => (
                  <Link key={c.slug} href={`/compare/${c.slug}`} className="group block">
                    <Card className="bg-slate-800/30 border-slate-700/30 hover:border-blue-500/30 transition">
                      <CardContent className="pt-4 pb-4 flex items-center justify-between">
                        <span className="text-sm text-slate-300 group-hover:text-blue-400 transition">{c.title}</span>
                        <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-blue-400 transition" />
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article",
        headline: page.metaTitle,
        description: page.metaDescription,
        author: { "@type": "Organization", name: "TopTradingStrategy.com" },
        publisher: { "@type": "Organization", name: "TopTradingStrategy.com" },
        datePublished: "2026-02-01", dateModified: "2026-03-01",
        mainEntityOfPage: `https://toptradingstrategy.com/compare/${page.slug}`,
      }) }} />
    </div>
  );
}
