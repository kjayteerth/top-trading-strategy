import { useParams } from "wouter";
import { Link } from "wouter";
import { getBlogPostBySlug, blogPosts } from "@/data/blog";
import { strategies } from "@/data/strategies";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight, User } from "lucide-react";
import Footer from "@/components/Footer";

export default function BlogPost() {
  const params = useParams<{ slug: string }>();
  const post = getBlogPostBySlug(params.slug || "");

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navigation />
        <main className="container py-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Article Not Found</h2>
          <Link href="/blog" className="text-blue-400 hover:text-blue-300 transition">Back to Blog</Link>
        </main>
      </div>
    );
  }

  const relatedStrats = strategies.filter(s => post.relatedStrategies.includes(s.slug));
  const otherPosts = blogPosts.filter(p => p.slug !== post.slug).slice(0, 2);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <SEOHead
        title={post.metaTitle}
        description={post.metaDescription}
        canonicalPath={`/blog/${post.slug}`}
        type="article"
        keywords={post.keywords}
      />
      <Navigation />

      <main className="container py-10 max-w-3xl">
        <Breadcrumbs items={[
          { label: "Blog", href: "/blog" },
          { label: post.title }
        ]} />

        <article>
          {/* Header */}
          <Badge className="bg-slate-700/50 text-slate-300 border-slate-600 mb-3">{post.category}</Badge>
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4">{post.title}</h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-8 pb-6 border-b border-slate-700/50">
            <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {post.author}</span>
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.publishDate}</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readingTime}</span>
          </div>

          {/* Content */}
          <div className="space-y-8">
            {post.sections.map((section, i) => (
              <section key={i}>
                <h2 className="text-xl font-bold text-white mb-3">{section.heading}</h2>
                {section.image && (
                  <img
                    src={section.image.src}
                    alt={section.image.alt}
                    loading="lazy"
                    className="w-full rounded-lg mb-4 border border-slate-700/50"
                  />
                )}
                <p className="text-slate-300 leading-relaxed mb-3">{section.content}</p>
                {section.list && (
                  <ul className="space-y-2 ml-1">
                    {section.list.map((item, j) => (
                      <li key={j} className="text-sm text-slate-300 flex items-start gap-2">
                        <ArrowRight className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Related Strategies */}
          {relatedStrats.length > 0 && (
            <div className="mt-10 pt-8 border-t border-slate-700/50">
              <h3 className="font-semibold text-white mb-4">Strategies Mentioned in This Article</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {relatedStrats.map(s => (
                  <Link key={s.slug} href={`/strategy/${s.slug}`} className="group">
                    <Card className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition">
                      <CardContent className="pt-4 pb-4">
                        <span className="font-medium text-white text-sm group-hover:text-blue-400 transition">{s.name}</span>
                        <span className="text-xs text-slate-500 ml-2">{s.winRate} win rate</span>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Other Posts */}
          {otherPosts.length > 0 && (
            <div className="mt-8 pt-8 border-t border-slate-700/50">
              <h3 className="font-semibold text-white mb-4">More Articles</h3>
              <div className="space-y-3">
                {otherPosts.map(p => (
                  <Link key={p.slug} href={`/blog/${p.slug}`} className="block group">
                    <Card className="bg-slate-800/30 border-slate-700/30 hover:border-blue-500/30 transition">
                      <CardContent className="pt-4 pb-4">
                        <h4 className="font-medium text-white text-sm group-hover:text-blue-400 transition mb-1">{p.title}</h4>
                        <span className="text-xs text-slate-500">{p.publishDate} &bull; {p.readingTime}</span>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metaTitle,
            description: post.metaDescription,
            author: { "@type": "Organization", name: "TopTradingStrategy.com" },
            publisher: { "@type": "Organization", name: "TopTradingStrategy.com" },
            datePublished: post.publishDate,
            dateModified: post.updatedDate,
            mainEntityOfPage: `https://toptradingstrategy.com/blog/${post.slug}`,
          }),
        }}
      />
    </div>
  );
}
