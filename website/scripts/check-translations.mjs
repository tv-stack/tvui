// Checks the translated docs against the English ones (src/content/docs/en), for the website build.
//
// - A missing translation is a WARNING: the page is built in that language from the English text,
//   with a notice, so an English page can land before its translation. The list says what to translate.
// - A translated page with no English page, or whose group, order or status differs from the English
//   page's, is an ERROR and fails the build: it would not be reachable, or the sidebars would differ.
//
// `--strict` turns the warnings into errors too.
import { existsSync, readFileSync, readdirSync } from "node:fs";

const dir = new URL("../src/content/docs/", import.meta.url);
const DEFAULT = "en";
const strict = process.argv.includes("--strict");
const locales = readdirSync(dir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name !== DEFAULT)
  .map((d) => d.name);
const pagesOf = (locale) =>
  readdirSync(new URL(`${locale}/`, dir), { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".md"));
const frontmatter = (locale, file) => {
  const source = readFileSync(new URL(`${locale}/${file}`, dir), "utf8");
  const block = source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  return Object.fromEntries(block.split("\n").map((l) => l.match(/^(\w+):\s*(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].trim()]));
};

const english = pagesOf(DEFAULT);
const warnings = [];
const errors = [];
for (const locale of locales) {
  const own = new Set(pagesOf(locale));
  for (const file of english) {
    if (!own.has(file)) {
      warnings.push(`${locale}/${file} is missing (shown in English until it is translated)`);
      continue;
    }
    const en = frontmatter(DEFAULT, file);
    const tr = frontmatter(locale, file);
    for (const key of ["group", "order", "status"]) {
      if (en[key] !== tr[key]) errors.push(`${locale}/${file}: ${key} is "${tr[key] ?? ""}", the English page has "${en[key] ?? ""}"`);
    }
  }
  for (const file of own) {
    if (!existsSync(new URL(`${DEFAULT}/${file}`, dir))) errors.push(`${locale}/${file} has no English page (${DEFAULT}/${file})`);
  }
}

if (warnings.length > 0) console.warn(`Untranslated docs pages:\n  ${warnings.join("\n  ")}`);
if (errors.length > 0 || (strict && warnings.length > 0)) {
  if (errors.length > 0) console.error(`Translated docs out of step with English:\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log(`Translations: ${english.length} English pages, ${locales.map((l) => `${l} ${pagesOf(l).length}`).join(", ")}.`);
