import fs from "node:fs";
import path from "node:path";
import { loadEnv } from "vite";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");

const loaded = loadEnv("production", rootDir, "");
const siteUrl = (process.env.VITE_SITE_URL || loaded.VITE_SITE_URL || "")
  .trim()
  .replace(/\/+$/, "");

if (!siteUrl) {
  console.error("FAIL: VITE_SITE_URL is missing during verification.");
  process.exit(1);
}

const LANDING_ROUTES = [
  "/terrace-roof-waterproofing-noida/",
  "/bathroom-waterproofing-noida/",
  "/basement-waterproofing-noida/",
  "/water-tank-waterproofing-noida/",
  "/industrial-waterproofing-noida/",
  "/wall-seepage-treatment-noida/",
];

const PAGES = [
  { route: "/", file: path.join(distDir, "index.html"), indexable: true, isLanding: false },
  ...LANDING_ROUTES.map((route) => ({
    route,
    file: path.join(distDir, route.replace(/^\/|\/$/g, ""), "index.html"),
    indexable: true,
    isLanding: true,
  })),
  { route: "/404.html", file: path.join(distDir, "404.html"), indexable: false, isLanding: false },
];

const forbiddenPlaceholders = [
  "91XXXXXXXXXX",
  "+91XXXXXXXXXX",
  "hello@yourdomain.in",
  "Kumar Waterproofing Solution",
  "4.9 / 47",
  "Sample Reviews – For Demonstration Only",
  "Demo Sample",
  "Rajesh Verma",
  "Sunita Sharma",
  "Anil Gupta",
  "Meena Nair",
  "Vikram Singh",
];

// Banned unsupported business claims (case-insensitive check on rendered text & JSON-LD).
// An allowlist pattern may ONLY permit an explicit negation/disclaimer if ever needed.
const bannedPatterns = [
  { label: "free inspection", regex: /\bfree\s+inspection\b/i },
  { label: "24/7", regex: /\b24\s*\/\s*7\b/i },
  { label: "certified", regex: /\bcertified\b/i },
  { label: "authorized/authorised", regex: /\bauthori[sz]ed\b/i },
  { label: "guarantee", regex: /\bguarantee[ds]?\b/i },
  { label: "warranty", regex: /\bwarrant(?:y|ies)\b/i },
  { label: "lifetime", regex: /\blifetime\b/i },
  { label: "100% permanent", regex: /\b100%\s*permanent\b/i },
  { label: "cheapest", regex: /\bcheapest\b/i },
  { label: "best in India", regex: /\bbest\b[^.]{0,40}\bIndia\b/i },
  { label: "food-grade", regex: /\bfood[\s-]+grade\b/i },
  { label: "drinking-water-safe", regex: /\bdrinking[\s-]+water[\s-]+safe\b/i },
];

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/gi, "'")
    .replace(/&nbsp;/g, " ");
}

function stripTags(html) {
  return decodeHtmlEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

function fail(message) {
  console.error(`FAIL: ${message}`);
  process.exit(1);
}

const seenTitles = new Map();
const seenDescriptions = new Map();

for (const page of PAGES) {
  if (!fs.existsSync(page.file)) {
    fail(`Missing prerendered HTML file for ${page.route}: ${page.file}`);
  }

  const html = fs.readFileSync(page.file, "utf8");
  const visibleText = stripTags(html);

  if (!/<html[^>]*\blang="en-IN"/i.test(html)) {
    fail(`${page.route}: missing <html lang="en-IN">`);
  }

  const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || [];
  if (h1Matches.length !== 1) {
    fail(`${page.route}: expected exactly 1 <h1>, found ${h1Matches.length}`);
  }

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    fail(`${page.route}: missing <title>`);
  }
  const titleText = decodeHtmlEntities(titleMatch[1].trim());
  if (seenTitles.has(titleText)) {
    fail(`${page.route}: duplicate <title> "${titleText}" (already used by ${seenTitles.get(titleText)})`);
  }
  seenTitles.set(titleText, page.route);

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descMatch || !descMatch[1].trim()) {
    fail(`${page.route}: missing meta description`);
  }
  const descText = decodeHtmlEntities(descMatch[1].trim());
  if (seenDescriptions.has(descText)) {
    fail(
      `${page.route}: duplicate meta description (already used by ${seenDescriptions.get(descText)})`
    );
  }
  seenDescriptions.set(descText, page.route);

  if (page.indexable) {
    const expectedCanonical = `${siteUrl}${page.route}`;
    const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
    if (!canonicalMatch || canonicalMatch[1] !== expectedCanonical) {
      fail(
        `${page.route}: expected canonical "${expectedCanonical}", got "${canonicalMatch?.[1] ?? "none"}"`
      );
    }
    const ogUrlMatch = html.match(/<meta\s+property="og:url"\s+content="([^"]*)"/i);
    if (!ogUrlMatch || ogUrlMatch[1] !== expectedCanonical) {
      fail(
        `${page.route}: expected og:url "${expectedCanonical}", got "${ogUrlMatch?.[1] ?? "none"}"`
      );
    }
  } else {
    if (!/<meta\s+name="robots"\s+content="noindex,nofollow"/i.test(html)) {
      fail(`${page.route}: 404.html must include robots noindex,nofollow`);
    }
  }

  for (const bad of forbiddenPlaceholders) {
    if (html.includes(bad)) {
      fail(`${page.route}: found forbidden placeholder string "${bad}"`);
    }
  }

  for (const pattern of bannedPatterns) {
    const match = visibleText.match(pattern.regex);
    if (match) {
      fail(`${page.route}: found banned claim "${pattern.label}" in visible text ("${match[0]}")`);
    }
  }

  // Validate JSON-LD
  const jsonLdMatches = [
    ...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi),
  ];
  if (jsonLdMatches.length !== 1) {
    fail(`${page.route}: expected single JSON-LD script block, found ${jsonLdMatches.length}`);
  }

  let parsedJsonLd;
  try {
    parsedJsonLd = JSON.parse(jsonLdMatches[0][1]);
  } catch (err) {
    fail(`${page.route}: invalid JSON-LD (${err.message})`);
  }

  const graph = parsedJsonLd["@graph"];
  if (!Array.isArray(graph)) {
    fail(`${page.route}: JSON-LD must use @graph`);
  }

  const rawJsonLdStr = jsonLdMatches[0][1];
  for (const forbiddenType of [
    '"Review"',
    '"AggregateRating"',
    '"openingHours"',
    '"openingHoursSpecification"',
    '"priceRange"',
    '"GeoCoordinates"',
    '"HowTo"',
    '"VideoObject"',
  ]) {
    if (rawJsonLdStr.includes(forbiddenType)) {
      fail(`${page.route}: forbidden schema field/type ${forbiddenType} found in JSON-LD`);
    }
  }

  for (const pattern of bannedPatterns) {
    const match = rawJsonLdStr.match(pattern.regex);
    if (match) {
      fail(`${page.route}: found banned claim "${pattern.label}" in JSON-LD ("${match[0]}")`);
    }
  }

  const types = new Set(graph.map((n) => n["@type"]));
  for (const requiredType of ["Organization", "WebSite", "HomeAndConstructionBusiness"]) {
    if (!types.has(requiredType)) {
      fail(`${page.route}: missing ${requiredType} in JSON-LD @graph`);
    }
  }

  const serviceCount = graph.filter((n) => n["@type"] === "Service").length;
  if (serviceCount !== 6) {
    fail(`${page.route}: expected 6 Service entities in JSON-LD, found ${serviceCount}`);
  }

  if (page.isLanding && !types.has("BreadcrumbList")) {
    fail(`${page.route}: landing page missing BreadcrumbList in JSON-LD`);
  }

  if (page.indexable) {
    const faqNode = graph.find((n) => n["@type"] === "FAQPage");
    if (!faqNode || !Array.isArray(faqNode.mainEntity) || faqNode.mainEntity.length === 0) {
      fail(`${page.route}: missing FAQPage entities in JSON-LD`);
    }

    for (const qItem of faqNode.mainEntity) {
      const qText = qItem?.name || "";
      const aText = qItem?.acceptedAnswer?.text || "";
      if (!visibleText.includes(qText) || !visibleText.includes(aText)) {
        fail(`${page.route}: FAQPage JSON-LD item "${qText}" does not match visible FAQ DOM text`);
      }
    }
  }

  // Verify required business contact & GBP snippets
  for (const req of [
    "Suraj Kumar Waterproofing",
    "+916209378221",
    "surajkumarwaterproofing@gmail.com",
    "201020",
    "https://share.google/0jGYMS4Sz65XUqpdA",
  ]) {
    if (!html.includes(req)) {
      fail(`${page.route}: missing required content "${req}"`);
    }
  }

  // Verify internal links resolve to actual files or valid homepage anchors
  const hrefMatches = [...html.matchAll(/href="([^"]+)"/gi)].map((m) => m[1]);
  for (const href of hrefMatches) {
    if (
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:") ||
      href.startsWith("sms:") ||
      href.startsWith("#")
    ) {
      continue;
    }

    if (href.startsWith("/#")) {
      const anchorId = href.slice(2);
      const homeHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
      if (!homeHtml.includes(`id="${anchorId}"`)) {
        fail(`${page.route}: broken homepage anchor link ${href}`);
      }
      continue;
    }

    if (href.startsWith("/")) {
      const cleanPath = href.split("#")[0].split("?")[0];
      if (cleanPath === "/") continue;
      if (cleanPath.startsWith("/assets/") || cleanPath === "/favicon.svg") {
        const assetFile = path.join(distDir, cleanPath.slice(1));
        if (!fs.existsSync(assetFile)) {
          fail(`${page.route}: missing asset referenced by ${href}`);
        }
        continue;
      }
      const targetHtml = path.join(distDir, cleanPath.replace(/^\/|\/$/g, ""), "index.html");
      if (!fs.existsSync(targetHtml)) {
        fail(`${page.route}: broken internal link "${href}" (expected ${targetHtml})`);
      }
    }
  }
}

// Verify homepage-specific elements
const homeHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
if (
  !homeHtml.includes("Khora Village, Noida") ||
  !homeHtml.includes("Dr. Fixit") ||
  !homeHtml.includes("Karan Vihar, Shiv Park, Khora Colony, Sector 62A, Ghaziabad, Noida, Uttar Pradesh 201020, India")
) {
  fail("Homepage missing Khora Village, Noida, Dr. Fixit, or confirmed address");
}
if (homeHtml.includes('id="reviews"') && !homeHtml.includes("data-nosnippet")) {
  fail("Homepage sample reviews section must carry data-nosnippet");
}

// Verify sitemap.xml
const sitemapPath = path.join(distDir, "sitemap.xml");
if (!fs.existsSync(sitemapPath)) fail("Missing dist/sitemap.xml");
const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
if (sitemapXml.includes("<lastmod>")) {
  fail("dist/sitemap.xml should omit <lastmod> when reliable per-page dates are unavailable");
}
const locs = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const expectedLocs = ["/", ...LANDING_ROUTES].map((r) => `${siteUrl}${r}`);
if (locs.length !== expectedLocs.length) {
  fail(`dist/sitemap.xml expected ${expectedLocs.length} URLs, found ${locs.length}`);
}
for (const expectedLoc of expectedLocs) {
  if (!locs.includes(expectedLoc)) {
    fail(`dist/sitemap.xml missing expected URL ${expectedLoc}`);
  }
}

// Verify robots.txt
const robotsPath = path.join(distDir, "robots.txt");
if (!fs.existsSync(robotsPath)) fail("Missing dist/robots.txt");
const robotsTxt = fs.readFileSync(robotsPath, "utf8");
if (!robotsTxt.includes(`Sitemap: ${siteUrl}/sitemap.xml`)) {
  fail("dist/robots.txt missing absolute Sitemap reference");
}
if (!robotsTxt.includes("User-agent: *\nAllow: /")) {
  fail("dist/robots.txt must allow normal search engine crawling");
}

// Verify llms.txt
const llmsPath = path.join(distDir, "llms.txt");
if (!fs.existsSync(llmsPath)) fail("Missing dist/llms.txt");
const llmsTxt = fs.readFileSync(llmsPath, "utf8");
for (const pattern of bannedPatterns) {
  if (pattern.regex.test(llmsTxt)) {
    fail(`dist/llms.txt contains banned claim "${pattern.label}"`);
  }
}
for (const demoName of ["Rajesh Verma", "Sunita Sharma", "Anil Gupta", "Meena Nair", "Vikram Singh"]) {
  if (llmsTxt.includes(demoName)) {
    fail(`dist/llms.txt must exclude demonstration testimonial name "${demoName}"`);
  }
}

const servicesSrc = fs.readFileSync(path.join(rootDir, "src", "data", "services.ts"), "utf8");
const brandsSrc = fs.readFileSync(path.join(rootDir, "src", "data", "brands.ts"), "utf8");
const reviewsSrc = fs.readFileSync(path.join(rootDir, "src", "data", "reviews.ts"), "utf8");

const unverifiedServices = (servicesSrc.match(/^\s*verified:\s*false/gm) || []).length;
const unverifiedBrands = (brandsSrc.match(/verified:\s*false/g) || []).length;
const pendingReviews = (reviewsSrc.match(/consent:\s*false/g) || []).length;

console.log("Content & SEO Verification Passed:");
console.log(`  - Verified ${PAGES.length} prerendered HTML routes (/, 6 service pages, 404.html)`);
console.log("  - Confirmed unique titles/descriptions, single H1, lang=en-IN, and canonicals");
console.log("  - Validated JSON-LD @graph, FAQPage DOM parity, and banned-phrase checks");
console.log("  - Verified sitemap.xml, robots.txt, llms.txt, and internal links");
console.log(
  `  - Verification flags summary: ${unverifiedServices} services awaiting method confirmation, ${unverifiedBrands} market-reference brands, ${pendingReviews} demo sample reviews`
);
