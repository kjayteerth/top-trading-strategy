import { useState, useMemo } from "react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { glossaryTerms, glossaryCategories } from "@/data/glossary";
import { strategies } from "@/data/strategies";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, ArrowRight, BookOpen } from "lucide-react";
import Footer from "@/components/Footer";

const categoryColors: Record<string, string> = {
  indicator: "bg-blue-500/20 text-blue-300 border-blue-500/50",
  strategy: "bg-green-500/20 text-green-300 border-green-500/50",
  risk: "bg-yellow-500/20 text-yellow-300 border-yellow-500/50",
  order: "bg-purple-500/20 text-purple-300 border-purple-500/50",
  analysis: "bg-cyan-500/20 text-cyan-300 border-cyan-500/50",
  market: "bg-orange-500/20 text-orange-300 border-orange-500/50",
  metric: "bg-pink-500/20 text-pink-300 border-pink-500/50",
};

export default function Glossary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTerms = useMemo(() => {
    let terms = glossaryTerms;
    if (activeCategory !== "all") {
      terms = terms.filter(t => t.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      terms = terms.filter(t =>
        t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q)
      );
    }
    return terms;
  }, [searchQuery, activeCategory]);

  // Group by first letter
  const grouped = useMemo(() => {
    const groups: Record<string, typeof filteredTerms> = {};
    for (const term of filteredTerms) {
      const letter = term.term[0].toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(term);
    }
    return groups;
  }, [filteredTerms]);

  const letters = Object.keys(grouped).sort();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Trading Glossary A-Z — 50+ Essential Trading Terms Explained"
        description="Complete trading glossary with 50+ essential terms every trader needs to know. From RSI and Bollinger Bands to position sizing and profit factor. Clear definitions with strategy examples."
        canonicalPath="/glossary"
        type="article"
        keywords="trading glossary, trading terms, what is RSI, what is mean reversion, trading definitions, stock market terms, day trading glossary, swing trading terminology, profit factor definition, Bollinger Bands explained, VCP pattern definition"
      />
      <Navigation />

      <main className="container py-10">
        <Breadcrumbs items={[{ label: "Trading Glossary" }]} />

        <section className="mb-8">
          <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
            <span>Published: January 20, 2026</span>
            <span>&bull;</span>
            <span>Last Updated: March 2026</span>
            <span>&bull;</span>
            <span>By TopTradingStrategy.com Research Team</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 flex items-center gap-3">
            <BookOpen className="w-10 h-10 text-blue-400" />
            Trading Glossary A-Z
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl">
            A comprehensive glossary of <strong>essential trading terms</strong> every day trader and swing trader needs to know. Each definition includes context on how the term applies to real <strong>backtested trading strategies</strong> and risk management.
          </p>
        </section>

        {/* Search & Filters */}
        <section className="mb-8 space-y-4">
          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search trading terms..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/50 text-sm"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {glossaryCategories.map(cat => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  activeCategory === cat.key
                    ? "bg-blue-500 text-white"
                    : "bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-700/50 border border-slate-700/50"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Letter Jumps */}
          <div className="flex flex-wrap gap-1">
            {letters.map(letter => (
              <a
                key={letter}
                href={`#letter-${letter}`}
                className="w-8 h-8 flex items-center justify-center rounded bg-slate-800/50 border border-slate-700/50 text-sm text-slate-400 hover:text-blue-400 hover:border-blue-500/50 transition"
              >
                {letter}
              </a>
            ))}
          </div>
        </section>

        {/* Results Count */}
        <p className="text-sm text-slate-500 mb-6">
          Showing {filteredTerms.length} of {glossaryTerms.length} terms
        </p>

        {/* Terms by Letter */}
        <div className="space-y-8">
          {letters.map(letter => (
            <section key={letter} id={`letter-${letter}`} className="scroll-mt-24">
              <h2 className="text-3xl font-bold text-blue-400 mb-4 border-b border-slate-700/50 pb-2">{letter}</h2>
              <div className="space-y-3">
                {grouped[letter].map(term => {
                  const relatedStrat = term.relatedStrategy
                    ? strategies.find(s => s.slug === term.relatedStrategy)
                    : null;
                  return (
                    <Card key={term.term} className="bg-slate-800/30 border-slate-700/30">
                      <CardContent className="pt-4 pb-4">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <h3 className="text-lg font-semibold text-white" id={term.term.toLowerCase().replace(/[^a-z0-9]/g, "-")}>
                            {term.term}
                          </h3>
                          <Badge className={`${categoryColors[term.category]} text-xs flex-shrink-0`}>
                            {term.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed">{term.definition}</p>
                        {relatedStrat && (
                          <Link
                            href={`/strategy/${relatedStrat.slug}`}
                            className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition mt-2"
                          >
                            <ArrowRight className="w-3 h-3" />
                            See: {relatedStrat.name} strategy
                          </Link>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* No Results */}
        {filteredTerms.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400 mb-2">No terms found matching your search.</p>
            <button
              onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}
              className="text-blue-400 hover:text-blue-300 transition text-sm"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* CTA */}
        <section className="mt-12 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-xl p-8 border border-blue-500/30 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">See These Terms in Action</h3>
          <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
            Every term in this glossary is used in our collection of 8 proven, backtested trading strategies. See how RSI, Bollinger Bands, mean reversion, and other concepts work in real trading systems.
          </p>
          <Link href="/" className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-3 px-8 rounded-lg transition-all">
            Explore Trading Strategies
            <ArrowRight className="w-5 h-5" />
          </Link>
        </section>
      </main>
      <Footer />

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "DefinedTermSet",
            name: "Trading Glossary A-Z",
            description: "Complete trading glossary with 50+ essential terms every trader needs to know.",
            hasDefinedTerm: glossaryTerms.map(t => ({
              "@type": "DefinedTerm",
              name: t.term,
              description: t.definition,
            })),
          }),
        }}
      />
    </div>
  );
}
