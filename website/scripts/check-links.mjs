// Fails the website build on a broken internal link: every href and src in the built pages that
// points into the site must name a page or file in dist (base path included), and a #fragment must
// name an id on that page. Pages in another language (dist/vi/...) must link to pages in their own
// language, so a reader is not sent back to English; links to files, the language switch and the
// hreflang alternates are the exceptions.
import { existsSync, readFileSync, readdirSync } from "node:fs";

const dist = new URL("../dist/", import.meta.url);
const base = ((process.env.BASE_PATH ?? "/tvui") || "/").replace(/\/$/, "");
// The languages besides English (default, unprefixed); keep in step with src/i18n/index.ts.
const LOCALES = ["vi"];
const pages = readdirSync(dist, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".html"));

const fileFor = (path) =>
  [path, `${path}.html`, `${path}/index.html`].find(
    (p) => p !== "" && existsSync(new URL(p.replace(/^\//, ""), dist)),
  );

const ids = new Map();
const idsOf = (file) => {
  if (!ids.has(file)) {
    const html = readFileSync(new URL(file.replace(/^\//, ""), dist), "utf8");
    ids.set(file, new Set([...html.matchAll(/\sid="([^"]*)"/g)].map((m) => m[1])));
  }
  return ids.get(file);
};

const localeOf = (sitePath) => LOCALES.find((l) => sitePath === `/${l}` || sitePath.startsWith(`/${l}/`));

const broken = [];
for (const page of pages) {
  const html = readFileSync(new URL(page, dist), "utf8");
  const pageLocale = localeOf(`/${page}`);
  // A tag's attributes, to tell the alternates and the language links from ordinary links.
  for (const [tag, attr, url] of html.matchAll(/<[^>]*\s(href|src)="([^"]*)"[^>]*>/g).map((m) => [m[0], m[1], m[2]])) {
    if (url.startsWith("//") || /^[a-z]+:/i.test(url)) continue;
    if (url.startsWith("#")) {
      const id = decodeURIComponent(url.slice(1));
      if (id && !idsOf(`/${page}`).has(id)) broken.push(`${page}: ${url} (no such id on the page)`);
      continue;
    }
    if (!url.startsWith("/")) continue;
    const [pathPart, fragment] = url.split("#");
    const path = decodeURI(pathPart.split("?")[0]);
    if (!path.startsWith(`${base}/`) && path !== base) {
      broken.push(`${page}: ${url} (outside the base path ${base})`);
      continue;
    }
    const sitePath = path.slice(base.length).replace(/\/$/, "") || "/index";
    const file = fileFor(sitePath);
    if (!file) {
      broken.push(`${page}: ${url}`);
      continue;
    }
    if (fragment && !idsOf(file.startsWith("/") ? file : `/${file}`).has(decodeURIComponent(fragment))) {
      broken.push(`${page}: ${url} (no id "${fragment}" on ${file})`);
    }
    const isPage = file.endsWith(".html") && attr === "href" && !/\shreflang=/.test(tag) && !/rel="(canonical|icon)"/.test(tag);
    if (pageLocale && isPage && localeOf(sitePath) !== pageLocale && !page.endsWith("404.html")) {
      broken.push(`${page}: ${url} (leaves the /${pageLocale}/ pages)`);
    }
  }
}

if (broken.length > 0) {
  console.error(`Broken internal links:\n  ${[...new Set(broken)].join("\n  ")}`);
  process.exit(1);
}
console.log(`Internal links: ${pages.length} pages checked, ${LOCALES.map((l) => `/${l}/`).join(", ")} included.`);
