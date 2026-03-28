import { Link } from "wouter";
import { traders } from "@/data/traders";
import { strategies } from "@/data/strategies";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, BookOpen, Quote, ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";

export default function TopTraders() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Top Traders of All Time — Trading Philosophies, Strategies & Free Resources"
        description="Explore profiles of the greatest traders in history including Paul Tudor Jones, Mark Minervini, Jesse Livermore, and Ed Seykota. Learn their trading philosophies, key principles, and access their free educational resources."
        canonicalPath="/top-traders"
        type="article"
        keywords="top traders, best traders in the world, famous stock traders, trading legends, Paul Tudor Jones, Mark Minervini, Jesse Livermore, trading philosophy, trader profiles"
      />
      <Navigation />

      <main className="container py-10">
        <Breadcrumbs items={[{ label: "Top Traders" }]} />

        <section className="mb-10">
          <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
            <span>Published: January 15, 2026</span>
            <span>&bull;</span>
            <span>Last Updated: March 2026</span>
            <span>&bull;</span>
            <span>By TopTradingStrategy.com Research Team</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Top Traders of All Time
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mb-6">
            Learn from the greatest traders in history. Each profile covers their <strong>trading philosophy</strong>, key achievements, core principles, and links to their <strong>free educational resources</strong>. These legendary traders have shaped modern technical analysis, quantitative trading, and risk management.
          </p>
          <p className="text-slate-400 text-sm">
            Many of these traders developed or inspired the <Link href="/" className="text-blue-400 hover:text-blue-300 transition">backtested trading strategies</Link> featured on this site.
          </p>
        </section>

        <div className="space-y-12">
          {traders.map(trader => {
            const linkedStrategies = strategies.filter(s => trader.relatedStrategies.includes(s.slug));
            return (
              <article key={trader.id} id={trader.slug} className="scroll-mt-24">
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                        <span className="text-xl font-bold text-white">{trader.initials}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-1">
                          <CardTitle className="text-2xl text-white">{trader.name}</CardTitle>
                          <Badge className="bg-slate-700/50 text-slate-300 border-slate-600">{trader.era}</Badge>
                        </div>
                        <p className="text-slate-400 text-sm">{trader.tradingStyle}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Bio */}
                    <p className="text-slate-300 leading-relaxed">{trader.bio}</p>

                    {/* Philosophy */}
                    <div className="bg-blue-500/5 border border-blue-500/20 rounded-lg p-5">
                      <div className="flex items-start gap-3">
                        <Quote className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                        <div>
                          <h3 className="font-semibold text-white mb-2">Trading Philosophy</h3>
                          <p className="text-slate-300 italic">{trader.philosophy}</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Achievements */}
                      <div>
                        <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                          <TrendingUpIcon />
                          Key Achievements
                        </h3>
                        <ul className="space-y-2">
                          {trader.achievements.map((a, i) => (
                            <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                              <span className="text-green-400 mt-0.5">&#10003;</span>
                              {a}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Key Principles */}
                      <div>
                        <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-purple-400" />
                          Core Trading Principles
                        </h3>
                        <ul className="space-y-2">
                          {trader.keyPrinciples.map((p, i) => (
                            <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                              <span className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">{i + 1}</span>
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Famous Quotes */}
                    <div>
                      <h3 className="font-semibold text-white mb-3">Notable Quotes</h3>
                      <div className="grid sm:grid-cols-1 gap-3">
                        {trader.famousQuotes.map((q, i) => (
                          <div key={i} className="bg-slate-900/50 p-3 rounded-lg border-l-2 border-blue-500/50">
                            <p className="text-sm text-slate-300 italic">"{q}"</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Free Resources & Related Strategies */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                          <ExternalLink className="w-4 h-4 text-cyan-400" />
                          Free Resources
                        </h3>
                        <ul className="space-y-2">
                          {trader.freeResources.map((r, i) => (
                            <li key={i}>
                              <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-400 hover:text-blue-300 transition flex items-center gap-1">
                                {r.title}
                                <Badge className="bg-slate-700/50 text-slate-400 border-slate-600 text-xs ml-1">{r.type}</Badge>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {linkedStrategies.length > 0 && (
                        <div>
                          <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                            <ArrowRight className="w-4 h-4 text-green-400" />
                            Related Strategies on This Site
                          </h3>
                          <ul className="space-y-2">
                            {linkedStrategies.map(s => (
                              <li key={s.slug}>
                                <Link href={`/strategy/${s.slug}`} className="text-sm text-blue-400 hover:text-blue-300 transition flex items-center gap-1">
                                  {s.name}
                                  <span className="text-slate-500 ml-1">({s.winRate} win rate)</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </article>
            );
          })}
        </div>
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "Top Traders of All Time — Trading Philosophies, Strategies & Free Resources",
            description: "Explore profiles of the greatest traders in history including Paul Tudor Jones, Mark Minervini, Jesse Livermore, and Ed Seykota.",
            author: { "@type": "Organization", name: "TopTradingStrategy.com" },
            publisher: { "@type": "Organization", name: "TopTradingStrategy.com" },
            datePublished: "2026-01-15",
            dateModified: "2026-03-01",
            mainEntityOfPage: "https://toptradingstrategy.com/top-traders",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Top Traders of All Time",
            itemListElement: traders.map((t, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: t.name,
              description: t.bio,
            })),
          }),
        }}
      />
    </div>
  );
}

function TrendingUpIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-400">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}
