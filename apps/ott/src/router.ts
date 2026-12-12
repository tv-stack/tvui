// A screen stack in a signal: opening a title pushes it, Back pops it, a top-bar section replaces
// the stack. Small on purpose: a TV app has few screens and one way back.
//
// In a browser the top screen is also the URL, under the app's root (`appRoot`): /title/<id>,
// /watch/<id>/<episode>, /movies... Opening a screen adds a history entry, so the browser's Back
// and Forward work and a URL can be shared or reloaded. A static host that has no file at such a URL
// (GitHub Pages) sends its 404 page, which comes back to the root with `?route=<path>`
// (website/src/pages/404.astro); the app then restores the URL and opens that screen.
import { createSignal } from "solid-js";

export type Section = "home" | "movies" | "series" | "search" | "settings";

export type Route =
  | { name: "profiles" }
  | { name: Section }
  | { name: "title"; id: string }
  | { name: "player"; id: string; episodeId?: string }
  | { name: "message"; kind: "downloads" | "offline" };

const SECTIONS: readonly Section[] = ["home", "movies", "series", "search", "settings"];

/**
 * The URL the app is served from, ending in "/": the build's base when it is absolute
 * (`OTT_BASE`, or "/" in dev), otherwise (a relative build, run from any folder) the folder of the
 * page it loaded from, which is the root: deep links reach the app through `?route=`.
 */
export const appRoot = import.meta.env.BASE_URL.startsWith("/")
  ? import.meta.env.BASE_URL
  : location.pathname.replace(/[^/]*$/, "");

/** The path of a screen, relative to the root. */
export function pathOf(r: Route): string {
  switch (r.name) {
    case "profiles":
      return "";
    case "title":
      return `title/${encodeURIComponent(r.id)}`;
    case "player":
      return `watch/${encodeURIComponent(r.id)}${r.episodeId ? `/${encodeURIComponent(r.episodeId)}` : ""}`;
    case "message":
      return `message/${r.kind}`;
    default:
      return r.name;
  }
}

/** The screen a path names, or undefined. */
export function routeOf(path: string): Route | undefined {
  const [head = "", a, b] = path.replace(/^\/+|\/+$/g, "").split("/").map(decodeURIComponent);
  if (head === "") return { name: "profiles" };
  if ((SECTIONS as readonly string[]).includes(head) && a === undefined) return { name: head as Section };
  if (head === "title" && a) return { name: "title", id: a };
  if (head === "watch" && a) return { name: "player", id: a, episodeId: b };
  if (head === "message" && (a === "downloads" || a === "offline")) return { name: "message", kind: a };
  return undefined;
}

/** The screens under one opened from a link, so Back still leads somewhere sensible. */
export function stackFor(r: Route): Route[] {
  switch (r.name) {
    case "profiles":
    case "home":
      return [r];
    case "player":
      return [{ name: "home" }, { name: "title", id: r.id }, r];
    case "message":
      return [{ name: "home" }, { name: "settings" }, r];
    default:
      return [{ name: "home" }, r];
  }
}

const url = (r: Route) => appRoot + pathOf(r);

/** The screen the page was opened at: `?route=` from the 404 page, else the path under the root. */
function initial(): Route {
  const redirected = new URLSearchParams(location.search).get("route");
  const path = redirected ?? (location.pathname.startsWith(appRoot) ? location.pathname.slice(appRoot.length) : "");
  return routeOf(path) ?? { name: "profiles" };
}

const first = initial();
const [stack, setStack] = createSignal<Route[]>(stackFor(first));
// How many history entries the app has added above the one it was opened at: Back goes through the
// browser's history while there are some, and never leaves the app.
let depth = typeof history.state?.ott === "number" ? (history.state.ott as number) : 0;
history.replaceState({ ott: depth }, "", url(first) + location.hash);

export const route = () => stack()[stack().length - 1]!;

/** Opens `to` over the current screen; Back returns. */
export function push(to: Route) {
  setStack((s) => [...s, to]);
  history.pushState({ ott: ++depth }, "", url(to));
}

const replace = (s: Route[]) => {
  setStack(s);
  history.replaceState({ ott: depth }, "", url(s[s.length - 1]!));
};

/** Shows a top-bar section, with Home under it so Back leads home. */
export const showSection = (section: Section) => replace(section === "home" ? [{ name: "home" }] : [{ name: "home" }, { name: section }]);

/** Starts over at `to` (picking a profile). */
export const reset = (to: Route) => replace([to]);

/** Back: the previous screen. Returns false at the bottom of the stack. */
export function back(): boolean {
  if (stack().length <= 1) return false;
  if (depth > 0) history.back();
  else replace(stack().slice(0, -1));
  return true;
}

// The browser's Back and Forward (and back() above). Going back, or to a screen still in the stack,
// pops to it (or opens it with the screens under it); going forward opens the URL's screen on top.
addEventListener("popstate", (e) => {
  const to = typeof e.state?.ott === "number" ? (e.state.ott as number) : 0;
  const target = routeOf(location.pathname.slice(appRoot.length)) ?? { name: "profiles" };
  const s = stack();
  const at = s.map(pathOf).lastIndexOf(pathOf(target));
  if (at === s.length - 1) {
    // Already there.
  } else if (to <= depth || at >= 0) setStack(at >= 0 ? s.slice(0, at + 1) : stackFor(target));
  else setStack([...s, target]);
  depth = to;
});
