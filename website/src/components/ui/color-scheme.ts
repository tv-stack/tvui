import { createColorScheme, createLocalStorage } from "@ui-sdk/core";

// The site's light / dark / system choice, on <html data-color-scheme>. The CSS maps it to
// `color-scheme`, and every colour token is a light-dark() pair (see styles/global.css).
// The "theme" key is the one the site used before, so a saved choice carries over.
export const colorScheme = createColorScheme({ storage: createLocalStorage("theme"), global: true });

// The scheme on screen now: the choice, or the browser's when the choice is "system".
export function shownScheme(): "light" | "dark" {
  const value = document.documentElement.dataset.colorScheme;
  if (value === "light" || value === "dark") return value;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
