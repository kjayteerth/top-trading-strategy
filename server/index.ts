import express from "express";
import { createServer } from "http";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { createProxyMiddleware } from "http-proxy-middleware";
import { getRouteMeta } from "../shared/seo-metadata.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // JSON body parsing for API requests
  app.use(express.json());

  // Proxy /api/* to Python FastAPI backend
  const apiTarget = process.env.API_URL || "http://localhost:8000";
  app.use(
    "/api",
    createProxyMiddleware({
      target: apiTarget,
      changeOrigin: true,
    })
  );

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath, { index: false }));

  // Read the index.html template once at startup
  const indexHtmlPath = path.join(staticPath, "index.html");
  let indexHtml = "";
  try {
    indexHtml = fs.readFileSync(indexHtmlPath, "utf-8");
  } catch {
    console.warn("Warning: index.html not found at", indexHtmlPath);
  }

  // Handle all routes — inject route-specific SEO meta tags into HTML
  app.get("*", (req, res) => {
    if (!indexHtml) {
      return res.sendFile(path.join(staticPath, "index.html"));
    }

    const meta = getRouteMeta(req.path);

    // Build meta tags string
    const metaTags = [
      `<title>${meta.title}</title>`,
      `<meta name="description" content="${escapeAttr(meta.description)}" />`,
      `<meta name="keywords" content="${escapeAttr(meta.keywords)}" />`,
      meta.robots ? `<meta name="robots" content="${meta.robots}" />` : `<meta name="robots" content="index, follow" />`,
      `<link rel="canonical" href="${meta.canonical}" />`,
      // Open Graph
      `<meta property="og:type" content="${meta.type}" />`,
      `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
      `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
      `<meta property="og:url" content="${meta.canonical}" />`,
      `<meta property="og:site_name" content="TopTradingStrategy.com" />`,
      `<meta property="og:image" content="https://toptradingstrategy.com/og-image.jpg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      // Twitter Card
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
      `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
      `<meta name="twitter:image" content="https://toptradingstrategy.com/og-image.jpg" />`,
    ].join("\n    ");

    // Build structured data scripts
    const schemaScripts = (meta.schema || [])
      .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
      .join("\n    ");

    // Build noscript fallback with key content for crawlers
    const noscript = `<noscript>
      <h1>${escapeHtml(meta.title)}</h1>
      <p>${escapeHtml(meta.description)}</p>
      <p>Visit <a href="https://toptradingstrategy.com">TopTradingStrategy.com</a> for proven, backtested trading strategies.</p>
    </noscript>`;

    // Inject into HTML — replace existing title and add meta tags after it
    let html = indexHtml;

    // Remove existing title tag and meta tags we'll replace
    html = html.replace(/<title>[^<]*<\/title>/, "");
    html = html.replace(/<meta name="description"[^>]*\/?>/g, "");
    html = html.replace(/<meta name="keywords"[^>]*\/?>/g, "");
    html = html.replace(/<meta name="robots"[^>]*\/?>/g, "");
    html = html.replace(/<link rel="canonical"[^>]*\/?>/g, "");
    html = html.replace(/<meta property="og:[^"]*"[^>]*\/?>/g, "");
    html = html.replace(/<meta name="twitter:[^"]*"[^>]*\/?>/g, "");
    // Remove existing inline JSON-LD from the template (they'll be route-specific now)
    html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");

    // Inject route-specific tags before </head>
    html = html.replace(
      "</head>",
      `    ${metaTags}\n    ${schemaScripts}\n  </head>`
    );

    // Inject noscript after <div id="root">
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n    ${noscript}`
    );

    res.setHeader("Content-Type", "text/html");
    res.send(html);
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

function escapeAttr(s: string): string {
  return s.replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

startServer().catch(console.error);
