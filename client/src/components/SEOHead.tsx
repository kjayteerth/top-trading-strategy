import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  type?: "website" | "article";
  keywords?: string;
  robots?: string;
}

export default function SEOHead({
  title,
  description,
  canonicalPath = "/",
  type = "website",
  keywords,
  robots,
}: SEOHeadProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    setMeta("description", description);
    if (keywords) setMeta("keywords", keywords);
    if (robots) setMeta("robots", robots);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:type", type, true);
    setMeta("og:url", `https://toptradingstrategy.com${canonicalPath}`, true);
    setMeta("og:site_name", "TopTradingStrategy.com", true);
    setMeta("og:image", "https://toptradingstrategy.com/og-image.jpg", true);
    setMeta("og:image:width", "1200", true);
    setMeta("og:image:height", "630", true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", "https://toptradingstrategy.com/og-image.jpg");

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `https://toptradingstrategy.com${canonicalPath}`;
  }, [title, description, canonicalPath, type, keywords, robots]);

  return null;
}
