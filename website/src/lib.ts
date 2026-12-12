import { getCollection, type CollectionEntry } from "astro:content";
import { DEFAULT_LOCALE, localeHref, useT, type Locale } from "./i18n";

export type Doc = CollectionEntry<"docs">;
export type Group = Doc["data"]["group"];

// The site has one section per group: the guide under /docs, each package under its own path.
// The labels are i18next keys (src/i18n/locales).
export const SECTIONS = {
  Guide: { path: "docs", label: "nav.docs" },
  Base: { path: "base", label: "nav.base" },
  Component: { path: "components", label: "nav.components" },
  Block: { path: "blocks", label: "nav.blocks" },
} as const satisfies Record<Group, { path: string; label: string }>;

export const href = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;

// Pages live in one folder per language: content/docs/en/base/button.md and
// content/docs/vi/base/button.md are the same page. The key is the id without the language
// (the glob loader drops "index": en/index.md is "en", en/base/index.md is "en/base").
export const docLocale = (doc: Doc) => doc.id.split("/")[0] as Locale;
export const docKey = (doc: Doc) => doc.id.split("/").slice(1).join("/");

// A doc's path inside its section: base/button.md is "button", an index.md is "" (the section's
// landing page).
export const docSlug = (doc: Doc) =>
  docKey(doc)
    .replace(/^(base|component|block)(\/|$)/, "")
    .replace(/(^|\/)index$/, "");
/** The page's site path, without the base path or a language: "/base/button". */
export const docPath = (doc: Doc) =>
  `/${SECTIONS[doc.data.group].path}${docSlug(doc) ? `/${docSlug(doc)}` : ""}`;
export const docHref = (doc: Doc, locale: Locale = DEFAULT_LOCALE) =>
  localeHref(locale, docPath(doc));

/** A page in one language: its own translation, or the English page when there is none yet. */
export interface LocalizedDoc {
  doc: Doc;
  fallback: boolean;
}

/** Every English page, in a language. */
export async function localizedDocs(locale: Locale): Promise<LocalizedDoc[]> {
  const all = await getCollection("docs");
  const byKey = new Map(
    all.filter((d) => docLocale(d) === locale).map((d) => [docKey(d), d]),
  );
  return all
    .filter((d) => docLocale(d) === DEFAULT_LOCALE)
    .map((en) => {
      const own = byKey.get(docKey(en));
      return own ? { doc: own, fallback: false } : { doc: en, fallback: locale !== DEFAULT_LOCALE };
    });
}

/** The docs of one section in a language, in sidebar order. */
export async function section(group: Group, locale: Locale = DEFAULT_LOCALE) {
  return (await localizedDocs(locale))
    .map((d) => d.doc)
    .filter((d) => d.data.group === group)
    .sort((a, b) => a.data.order - b.data.order);
}

/** A section's sidebar links in a language, the page at `path` ("/tvui/base/button") marked current. */
export async function sidebarItems(group: Group, locale: Locale, path: string) {
  const t = useT(locale);
  return (await section(group, locale)).map((doc) => ({
    text: group !== "Guide" && docSlug(doc) === "" ? t("sidebar.overview") : doc.data.title,
    href: docHref(doc, locale),
    current: docHref(doc, locale) === path,
    badge: doc.data.status === "coming-soon" ? t("sidebar.soon") : undefined,
  }));
}

/** A page's table of contents: its h2 and h3 headings. */
export const tocItems = (headings: { depth: number; slug: string; text: string }[]) =>
  headings
    .filter((h) => h.depth === 2 || h.depth === 3)
    .map((h) => ({ text: h.text, href: `#${h.slug}`, depth: h.depth }));

/** The label above a section's sidebar. */
export const sidebarLabel = (group: Group, locale: Locale) =>
  group === "Guide" ? useT(locale)("sidebar.guide") : `@tvui-kit/${group.toLowerCase()}`;

/** getStaticPaths of the doc pages in one language: /docs/<page>, /base/<page>, /components/<page>, /blocks/<page>. */
export async function docStaticPaths(locale: Locale) {
  const all = await getCollection("docs");
  const translated = (key: string) =>
    [...new Set(all.filter((d) => docKey(d) === key).map(docLocale))];
  return (await localizedDocs(locale)).map(({ doc, fallback }) => ({
    params: { section: SECTIONS[doc.data.group].path, slug: docSlug(doc) || undefined },
    props: { doc, fallback, locale, translated: translated(docKey(doc)) },
  }));
}
