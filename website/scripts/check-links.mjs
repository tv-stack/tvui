// Fails the website build on a broken internal link: every href and src in the built pages that
// points into the site must name a page or file in dist (base path included).
import { existsSync, readFileSync, readdirSync } from "node:fs";

const dist = new URL("../dist/", import.meta.url);
const base = ((process.env.BASE_PATH ?? "/tvui") || "/").replace(/\/$/, "");
const pages = readdirSync(dist, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".html"));

const exists = (path) =>
  [path, `${path}.html`, `${path}/index.html`].some((p) => p !== "" && existsSync(new URL(p.replace(/^\//, ""), dist)));

const broken = [];
for (const page of pages) {
  const html = readFileSync(new URL(page, dist), "utf8");
  for (const [, url] of html.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) {
    if (url.startsWith("//")) continue;
    const path = decodeURI(url.split(/[?#]/)[0]);
    if (!path.startsWith(`${base}/`) && path !== base) broken.push(`${page}: ${url} (outside the base path ${base})`);
    else if (!exists(path.slice(base.length).replace(/\/$/, "") || "/index")) broken.push(`${page}: ${url}`);
  }
}

if (broken.length > 0) {
  console.error(`Broken internal links:\n  ${[...new Set(broken)].join("\n  ")}`);
  process.exit(1);
}
console.log(`Internal links: ${pages.length} pages checked.`);
