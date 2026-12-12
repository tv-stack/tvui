import { createInstance, type TFunction } from "i18next";
import en from "./locales/en.json";
import vi from "./locales/vi.json";

// The site's languages. English is the default and lives at the unprefixed URLs (/tv-ui/...);
// every other language gets its own prefix (/tv-ui/vi/...). To add one, see docs/translating
// (src/content/docs/en/translating.md).
export const LOCALES = ["en", "vi"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

// localStorage keys of i18n/client.ts: the reader's own choice, and that the first-visit detection ran.
// They keep the project's former name so a reader's saved language survives the rename.
export const STORAGE_KEY = "tvui-lang";
export const DETECTED_KEY = "tvui-lang-detected";

export const resources = { en: { translation: en }, vi: { translation: vi } } satisfies Record<
  Locale,
  { translation: typeof en }
>;

export const isLocale = (value: unknown): value is Locale => LOCALES.includes(value as Locale);

// One i18next instance per language, built synchronously from the bundled strings, so the same
// call works at build time (Astro pages) and in the browser (Solid islands).
const instances = new Map<Locale, TFunction>();
export function useT(locale: Locale): TFunction {
  let t = instances.get(locale);
  if (!t) {
    const i18n = createInstance();
    i18n.init({
      lng: locale,
      fallbackLng: DEFAULT_LOCALE,
      supportedLngs: [...LOCALES],
      resources,
      initAsync: false,
      interpolation: { escapeValue: false },
    });
    t = i18n.t;
    instances.set(locale, t);
  }
  return t;
}

/** The page language in the browser, from <html lang> (set at build time). */
export const pageLocale = (): Locale => {
  const lang = document.documentElement.lang;
  return isLocale(lang) ? lang : DEFAULT_LOCALE;
};

const base = () => import.meta.env.BASE_URL.replace(/\/$/, "");

/**
 * A site path ("/base/button", "/" for home) in a language, with the base path: the URL GitHub
 * Pages serves without a redirect. Pages are built as x.html, served at /x; the English home is
 * the base path's index.html, served at /tv-ui/ (GitHub Pages redirects /tv-ui to it).
 */
export function localeHref(locale: Locale, path: string): string {
  const prefix = locale === DEFAULT_LOCALE ? "" : `/${locale}`;
  const rest = path === "/" ? "" : path;
  return prefix || rest ? `${base()}${prefix}${rest}` : `${base()}/`;
}

/**
 * Splits a URL pathname (base path included, maybe ending in .html or /) into its language and
 * its site path, so the same page can be named in another language.
 */
export function parsePath(pathname: string): { locale: Locale; path: string } {
  let path = pathname.replace(/\.html$/, "").replace(/\/index$/, "");
  if (path.startsWith(base())) path = path.slice(base().length);
  path = path.replace(/\/$/, "") || "/";
  const [, first] = path.split("/");
  if (isLocale(first) && first !== DEFAULT_LOCALE) {
    return { locale: first, path: path.slice(first.length + 1) || "/" };
  }
  return { locale: DEFAULT_LOCALE, path };
}
