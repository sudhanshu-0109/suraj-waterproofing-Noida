import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

async function prerender() {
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
  const { render } = await import(pathToFileURL(serverEntry).href);
  const appHtml = render();

  const indexPath = path.join(distDir, "index.html");
  let html = fs.readFileSync(indexPath, "utf8");
  html = html.replace("<!--SSR_OUTLET-->", appHtml);

  const siteUrl = process.env.VITE_SITE_URL?.trim().replace(/\/+$/, "");
  if (siteUrl) {
    const canonicalTags = [
      `<link rel="canonical" href="${siteUrl}/" />`,
      `<meta property="og:url" content="${siteUrl}/" />`,
    ].join("\n    ");
    html = html.replace("<!--CANONICAL_PLACEHOLDER-->", canonicalTags);

    fs.writeFileSync(
      path.join(distDir, "sitemap.xml"),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`
    );

    fs.writeFileSync(
      path.join(distDir, "robots.txt"),
      `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
    );
  } else {
    html = html.replace("    <!--CANONICAL_PLACEHOLDER-->\n", "");
  }

  fs.writeFileSync(indexPath, html, "utf8");
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log("Prerendered static HTML into dist/index.html");
}

prerender().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
