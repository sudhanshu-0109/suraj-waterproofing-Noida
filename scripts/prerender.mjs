import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build, loadEnv } from "vite";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function resolveSiteUrl() {
  const loaded = loadEnv("production", rootDir, "");
  const raw = (process.env.VITE_SITE_URL || loaded.VITE_SITE_URL || "").trim();
  const normalized = raw.replace(/\/+$/, "");

  if (!normalized) {
    console.error(
      [
        "ERROR: VITE_SITE_URL is required for production builds.",
        "Set VITE_SITE_URL (for example https://suraj-kumar-waterproofing.vercel.app) in your",
        "environment or .env.local / Vercel Project Settings before running `npm run build`.",
      ].join("\n")
    );
    process.exit(1);
  }

  let parsed;
  try {
    parsed = new URL(normalized);
  } catch {
    console.error(`ERROR: Invalid VITE_SITE_URL value "${raw}". Must be a valid http(s) URL.`);
    process.exit(1);
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    console.error(`ERROR: VITE_SITE_URL must use https:// or http:// (got "${raw}").`);
    process.exit(1);
  }

  return normalized;
}

function applyRouteHead(templateHtml, meta, siteUrl, ogImagePath) {
  const escapedTitle = escapeHtmlText(meta.title);
  const escapedAttrTitle = escapeHtmlAttr(meta.title);
  const escapedDesc = escapeHtmlAttr(meta.description);
  const escapedRobots = escapeHtmlAttr(meta.robots);
  const absOgImage = escapeHtmlAttr(`${siteUrl}${ogImagePath}`);

  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapedDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
    `<meta name="robots" content="${escapedRobots}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapedAttrTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapedDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${absOgImage}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapedAttrTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapedDesc}" />`
  );

  if (meta.pathname === "/404.html") {
    html = html.replace("    <!--CANONICAL_PLACEHOLDER-->\n", "");
  } else {
    const canonicalUrl = escapeHtmlAttr(`${siteUrl}${meta.canonicalPath}`);
    const canonicalTags = [
      `<link rel="canonical" href="${canonicalUrl}" />`,
      `<meta property="og:url" content="${canonicalUrl}" />`,
    ].join("\n    ");
    html = html.replace("<!--CANONICAL_PLACEHOLDER-->", canonicalTags);
  }

  return html;
}

async function prerender() {
  const siteUrl = resolveSiteUrl();

  await build({
    root: rootDir,
    logLevel: "silent",
    build: {
      ssr: "src/entry-server.tsx",
      outDir: "dist-ssr",
      emptyOutDir: true,
      rollupOptions: {
        output: {
          format: "es",
        },
      },
    },
  });

  const serverEntry = path.join(ssrDir, "entry-server.js");
  const { render, LANDING_PAGES, getPageMeta, SITE } = await import(pathToFileURL(serverEntry).href);

  const indexPath = path.join(distDir, "index.html");
  const templateHtml = fs.readFileSync(indexPath, "utf8");

  const routes = [
    { pathname: "/", outputFile: indexPath },
    ...LANDING_PAGES.map((page) => ({
      pathname: page.slug,
      outputFile: path.join(distDir, page.slug.replace(/^\/|\/$/g, ""), "index.html"),
    })),
    { pathname: "/404.html", outputFile: path.join(distDir, "404.html") },
  ];

  for (const route of routes) {
    const meta = getPageMeta(route.pathname);
    const appHtml = render(route.pathname, siteUrl);
    let pageHtml = applyRouteHead(templateHtml, meta, siteUrl, SITE.ogImagePath);
    pageHtml = pageHtml.replace("<!--SSR_OUTLET-->", appHtml);

    fs.mkdirSync(path.dirname(route.outputFile), { recursive: true });
    fs.writeFileSync(route.outputFile, pageHtml, "utf8");
  }

  const sitemapUrls = ["/", ...LANDING_PAGES.map((p) => p.slug)].map(
    (p) => `  <url>\n    <loc>${siteUrl}${p}</loc>\n  </url>`
  );

  fs.writeFileSync(
    path.join(distDir, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join("\n")}\n</urlset>\n`,
    "utf8"
  );

  const robotsTxt = [
    "User-agent: *",
    "Allow: /",
    "",
    "# Configurable AI crawler policy (pending owner decision):",
    "# Googlebot: standard Google Search indexing (allowed).",
    "# Google-Extended / GPTBot / OAI-SearchBot / ClaudeBot / PerplexityBot:",
    "# uncomment a User-agent block below to restrict a specific crawler after owner approval.",
    "# User-agent: GPTBot",
    "# Disallow: /",
    "",
    `Sitemap: ${siteUrl}/sitemap.xml`,
    "",
  ].join("\n");
  fs.writeFileSync(path.join(distDir, "robots.txt"), robotsTxt, "utf8");

  // Update dist/llms.txt with absolute base URL references if helpful while keeping concise factual copy
  const llmsPath = path.join(distDir, "llms.txt");
  if (fs.existsSync(llmsPath)) {
    const llmsContent = fs
      .readFileSync(llmsPath, "utf8")
      .replace(/\]\(\/([^)]+)\)/g, `](${siteUrl}/$1)`);
    fs.writeFileSync(llmsPath, llmsContent, "utf8");
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(
    `Prerendered ${routes.length} static HTML files (/, 6 service pages, 404.html) using ${siteUrl}`
  );
}

prerender().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
