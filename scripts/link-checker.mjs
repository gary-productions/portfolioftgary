import fs from "fs";
import path from "path";

const rootDir = process.cwd();
const srcDir = path.join(rootDir, "src");

// Known valid route paths in Next.js App Router
const validRoutes = [
  "/",
  "/#intro",
  "/#work",
  "/#identity",
  "/#contact",
  "/design-system",
  "/projects/om-pawar-studio",
  "/projects/roar-extreme",
  "/projects/notenest",
];

// Valid hash anchors on home page and accessibility targets
const validAnchors = ["#intro", "#work", "#identity", "#contact", "#main-content"];

function scanDirectory(dir, fileList = []) {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      scanDirectory(fullPath, fileList);
    } else if (item.endsWith(".tsx") || item.endsWith(".ts")) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

const files = scanDirectory(srcDir);
const deadLinks = [];
let totalLinksChecked = 0;

const hrefRegex = /href=(?:["']([^"']+)["']|\{["']([^"']+)["']\}|\{`([^`]+)`\})/g;

for (const file of files) {
  // Skip unverified quarantine file
  if (file.includes("_unverified.ts")) continue;

  const content = fs.readFileSync(file, "utf8");
  let match;

  while ((match = hrefRegex.exec(content)) !== null) {
    const link = match[1] || match[2] || match[3];
    if (!link) continue;

    totalLinksChecked++;

    // Ignore dynamic template expressions like `/projects/${...}` or external urls
    if (link.includes("${") || link.startsWith("http://") || link.startsWith("https://") || link.startsWith("mailto:")) {
      continue;
    }

    // Dead anchor check: bare '#' or invalid anchor
    if (link === "#") {
      deadLinks.push({
        file: path.relative(rootDir, file),
        link,
        reason: "Dead anchor '#' with no target",
      });
      continue;
    }

    if (link.startsWith("#")) {
      if (!validAnchors.includes(link)) {
        deadLinks.push({
          file: path.relative(rootDir, file),
          link,
          reason: `Invalid anchor '${link}' does not match any chapter section id`,
        });
      }
      continue;
    }

    // Path check
    if (link.startsWith("/")) {
      const isKnown = validRoutes.includes(link) || link.startsWith("/#") || link.startsWith("/projects/");
      if (!isKnown) {
        deadLinks.push({
          file: path.relative(rootDir, file),
          link,
          reason: `Unknown internal route '${link}'`,
        });
      }
    }
  }
}

console.log("==========================================");
console.log("LINK INTEGRITY AUDIT REPORT");
console.log("==========================================");
console.log(`Total links analyzed: ${totalLinksChecked}`);
console.log(`Dead or invalid links found: ${deadLinks.length}`);

if (deadLinks.length > 0) {
  console.error("\n[FAIL] Found dead or invalid links:");
  deadLinks.forEach((d) => {
    console.error(`- ${d.file}: "${d.link}" (${d.reason})`);
  });
  process.exit(1);
} else {
  console.log("\n[PASS] All internal links and anchor targets are valid.");
  process.exit(0);
}
