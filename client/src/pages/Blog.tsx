import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { blogPosts } from "@/data/blog";
import { strategies } from "@/data/strategies";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import Footer from "@/components/Footer";

export default function Blog() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title="Trading Blog — Market Insights, Strategy Analysis & Education | TopTradingStrategy.com"
        description="Expert trading articles covering strategy analysis, backtesting methodology, trading psychology, and market insights. New posts weekly from our quantitative research team."
        canonicalPath="/blog"
        type="website"
        keywords="trading blog, trading strategy articles, day trading education, swing trading insights, backtesting articles, trading psychology, market analysis"
      />
      <Navigation />

      <main className="container py-10 max-w-4xl">
        <Breadcrumbs items={[{ label: "Blog" }]} />

        <h1 className="text-4xl lg:text-5xl font-bold text-white mb-3">Trading Insights & Education</h1>
        <p className="text-lg text-slate-300 mb-10">
          Data-driven articles on <strong>trading strategies</strong>, backtesting methodology, risk management, and trading psychology from our research team.
        </p>

        <div className="space-y-6">
          {blogPosts.map((post, i) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="block group">
              <Card className={`bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition ${i === 0 ? "border-blue-500/30" : ""}`}>
                <CardContent className="pt-6">
                  {i === 0 && <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/50 mb-3">Latest</Badge>}
                  <Badge className="bg-slate-700/50 text-slate-300 border-slate-600 mb-3 ml-1">{post.category}</Badge>
                  <h2 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition">{post.title}</h2>
                  <p className="text-sm text-slate-400 mb-3">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.publishDate}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readingTime}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm text-blue-400 group-hover:text-blue-300 transition mt-3">
                    Read article <ArrowRight className="w-3 h-3" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
