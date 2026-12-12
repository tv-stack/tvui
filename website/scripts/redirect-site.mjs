// Writes a site that only redirects: every URL under this site's base path goes to the same path on
// another origin. The /tvui project site becomes this once the docs are published at the root of
// https://tv-stack.github.io (see .github/workflows/pages.yml and the tvui-deploy skill), so old
// links keep working.
//
//   node scripts/redirect-site.mjs <out-dir>
//
// BASE_PATH is the path this site is served at (default /tvui); TARGET_URL the site to send readers
// to (default https://tv-stack.github.io). GitHub Pages serves 404.html for every path it has no
// file for, so index.html and 404.html cover every URL.
import { mkdirSync, writeFileSync } from "node:fs";

const out = process.argv[2];
if (!out) throw new Error("usage: node scripts/redirect-site.mjs <out-dir>");
const base = (process.env.BASE_PATH ?? "/tvui").replace(/\/$/, "");
const target = (process.env.TARGET_URL || "https://tv-stack.github.io").replace(/\/$/, "");

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>tvui-kit has moved</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${target}/">
<script>
  // The same page on the new site: the path without the old base, with its query and fragment.
  var p = location.pathname;
  var b = ${JSON.stringify(base)};
  if (b && (p === b || p.indexOf(b + "/") === 0)) p = p.slice(b.length) || "/";
  location.replace(${JSON.stringify(target)} + p + location.search + location.hash);
</script>
<noscript><meta http-equiv="refresh" content="0; url=${target}/"></noscript>
</head>
<body>
<p>tvui-kit has moved to <a href="${target}/">${target}/</a>.</p>
</body>
</html>
`;

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/index.html`, page);
writeFileSync(`${out}/404.html`, page);
writeFileSync(`${out}/.nojekyll`, "");
console.log(`Redirect site in ${out}: ${base || "/"}* -> ${target}/*`);
