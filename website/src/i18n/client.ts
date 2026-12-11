import { createInstance } from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { DEFAULT_LOCALE, DETECTED_KEY, LOCALES, STORAGE_KEY, localeHref, pageLocale, parsePath, type Locale } from ".";

// Picks the page language in the browser with i18next-browser-languagedetector:
//
// - ?lang=vi in the URL, or a choice made in the language switcher, is the reader's choice: it is
//   remembered (localStorage STORAGE_KEY) and wins, so every page opens in that language.
// - Otherwise, on the first visit only, the browser's languages (navigator) decide. That happens
//   once: DETECTED_KEY records it, and later visits keep the language of the URL.
//
// A redirect goes to the same page in the other language with location.replace, which then finds
// its own language and stops, so there is no loop. The head script in layouts/Base.astro hides
// the page while a redirect may follow, so the wrong language never shows.

const detector = new LanguageDetector();
const i18n = createInstance();
i18n.use(detector).init({
  supportedLngs: [...LOCALES],
  nonExplicitSupportedLngs: true,
  fallbackLng: DEFAULT_LOCALE,
  resources: {},
  initAsync: false,
  detection: {
    order: ["querystring", "localStorage", "navigator"],
    lookupQuerystring: "lang",
    lookupLocalStorage: STORAGE_KEY,
    caches: [],
  },
});

/** The supported language the given detectors find, if any ("vi-VN" counts as "vi"). */
function detect(order: string[]): Locale | undefined {
  const found = detector.detect(order);
  const codes = (Array.isArray(found) ? found : [found]).filter((c): c is string => !!c);
  for (const code of codes) {
    const lng = i18n.services.languageUtils.getLanguagePartFromCode(code);
    if ((LOCALES as readonly string[]).includes(lng)) return lng as Locale;
  }
  return undefined;
}

const storage = {
  get: (key: string) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set: (key: string, value: string) => {
    try {
      localStorage.setItem(key, value);
    } catch {}
  },
};

/** Remembers the reader's choice; it wins over detection from then on. */
export function rememberLocale(locale: Locale) {
  detector.cacheUserLanguage(locale, ["localStorage"]);
  storage.set(DETECTED_KEY, "1");
}

/** The URL of the page on screen in another language, with its query (minus ?lang) and hash. */
export function sameUrlIn(locale: Locale): string {
  const { path } = parsePath(location.pathname);
  const params = new URLSearchParams(location.search);
  params.delete("lang");
  const query = params.toString();
  return `${localeHref(locale, path)}${query ? `?${query}` : ""}${location.hash}`;
}

export function detectAndRedirect() {
  if (!document.documentElement.hasAttribute("data-detect-language")) return;
  const page = pageLocale();
  const fromQuery = detect(["querystring"]);
  if (fromQuery) rememberLocale(fromQuery);
  const chosen = fromQuery ?? detect(["localStorage"]);
  const target = chosen ?? (storage.get(DETECTED_KEY) ? undefined : detect(["navigator"]));
  storage.set(DETECTED_KEY, "1");

  if (target && target !== page) {
    location.replace(sameUrlIn(target));
    return;
  }
  if (new URLSearchParams(location.search).has("lang")) history.replaceState(history.state, "", sameUrlIn(page));
  document.documentElement.removeAttribute("data-lang-pending");
}
