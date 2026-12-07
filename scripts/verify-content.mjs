import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const htmlPath = path.join(rootDir, "dist", "index.html");

if (!fs.existsSync(htmlPath)) {
  console.error("Missing dist/index.html. Run build first.");
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, "utf8");

const forbiddenStrings = [
  "91XXXXXXXXXX",
  "+91XXXXXXXXXX",
  "hello@yourdomain.in",
  "Kumar Waterproofing Solution",
  "4.9 / 47",
];

for (const bad of forbiddenStrings) {
  if (html.includes(bad)) {
    console.error(`FAIL: Found forbidden placeholder/reference string in dist/index.html: ${bad}`);
    process.exit(1);
  }
}

const requiredSnippets = [
  "<h1",
  "Suraj Kumar Waterproofing",
  "+916209378221",
  "916209378221",
  "surajkumarwaterproofing@gmail.com",
  "Khora Village, Noida",
  '"@type":"LocalBusiness"',
  '"@type":"FAQPage"',
  "Dr. Fixit",
];

for (const req of requiredSnippets) {
  if (!html.includes(req)) {
    console.error(`FAIL: Missing required prerendered content in dist/index.html: ${req}`);
    process.exit(1);
  }
}

const servicesSrc = fs.readFileSync(path.join(rootDir, "src", "data", "services.ts"), "utf8");
const brandsSrc = fs.readFileSync(path.join(rootDir, "src", "data", "brands.ts"), "utf8");
const reviewsSrc = fs.readFileSync(path.join(rootDir, "src", "data", "reviews.ts"), "utf8");

const unverifiedServices = (servicesSrc.match(/^\s*verified:\s*false/gm) || []).length;
const unverifiedBrands = (brandsSrc.match(/verified:\s*false/g) || []).length;
const pendingReviews = (reviewsSrc.match(/consent:\s*false/g) || []).length;

console.log("Content & SEO Verification Passed:");
console.log("  - Prerendered HTML, H1, LocalBusiness & FAQPage JSON-LD present");
console.log("  - Verified contact channels active (+916209378221 / surajkumarwaterproofing@gmail.com)");
console.log(
  `  - Verification flags summary: ${unverifiedServices} services awaiting method confirmation, ${unverifiedBrands} market-reference brands, ${pendingReviews} demo sample reviews`
);
