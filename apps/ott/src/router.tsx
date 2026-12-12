// The app's routes, on @solidjs/router. Each screen has a URL under the app's root (`appRoot`):
// /title/<id>, /watch/<id>/<episode>, /movies... Opening a screen adds a history entry, so the
// browser's Back and Forward work and a URL can be shared or reloaded. A static host that has no
// file at such a URL (GitHub Pages) sends its 404 page, which comes back to the root with
// `?route=<path>` (website/src/pages/404.astro); the URL is put back before the router reads it.
//
// The remote's Back walks the same history while the app has added entries; on the entry the app
// was opened at (a deep link, a reload), it opens the screen's parent instead (`info.parent`), so
// Back from /watch/<id> leads to the title, then home.
import { Show } from "solid-js";
import { createRouter, defineRoute, useNavigate, type Navigator } from "@solidjs/router";
import { Home } from "./screens/Home";
import { Browse } from "./screens/Browse";
import { TitleScreen } from "./screens/TitleScreen";
import { Player } from "./screens/Player";
import { Search } from "./screens/Search";
import { Settings } from "./screens/Settings";
import { Message } from "./screens/Message";
import { Profiles } from "./screens/Profiles";
import { forgetFocus } from "./focus-memory";

export type Section = "home" | "movies" | "series" | "search" | "settings";

declare module "@solidjs/router" {
  interface RouteInfo {
    /** The screen under this one, relative to the root, for Back on the entry the app opened at. */
    parent?: (params: Record<string, string | undefined>) => string;
  }
}

/**
 * The URL the app is served from, ending in "/": the build's base when it is absolute
 * (`OTT_BASE`, or "/" in dev), otherwise (a relative build, run from any folder) the folder of the
 * page it loaded from, which is the root: deep links reach the app through `?route=`.
 */
export const appRoot = import.meta.env.BASE_URL.startsWith("/")
  ? import.meta.env.BASE_URL
  : location.pathname.replace(/[^/]*$/, "");

// Back from the 404 page: open the path it was asked for.
const redirected = new URLSearchParams(location.search).get("route");
if (redirected !== null) history.replaceState(history.state, "", appRoot + redirected.replace(/^\/+/, "") + location.hash);

const home = () => "home";

export const Router = createRouter({
  base: appRoot,
  // The document never scrolls (./desktop.ts): every scroll is in the canvas, so no page scroll to keep.
  scrollRestoration: false,
  routes: [
    { path: "/", component: Profiles },
    { path: "/home", component: Home },
    { path: "/movies", component: () => <Browse kind="movies" />, info: { parent: home } },
    { path: "/series", component: () => <Browse kind="series" />, info: { parent: home } },
    { path: "/search", component: Search, info: { parent: home } },
    { path: "/settings", component: Settings, info: { parent: home } },
    // Keyed on the path: another title (or episode) is a new screen, which takes the focus again.
    defineRoute({
      path: "/title/:id",
      info: { parent: home },
      component: (p) => (
        <Show when={p.location.pathname} keyed>
          {(_path) => <TitleScreen id={p.params.id} />}
        </Show>
      ),
    }),
    defineRoute({
      path: "/watch/:id/:episode?",
      info: { parent: (p) => `title/${encodeURIComponent(p.id!)}` },
      component: (p) => (
        <Show when={p.location.pathname} keyed>
          {(_path) => <Player id={p.params.id} episodeId={p.params.episode} />}
        </Show>
      ),
    }),
    defineRoute({
      path: "/message/:kind",
      matchFilters: { kind: ["downloads", "offline"] },
      info: { parent: () => "settings" },
      component: (p) => <Message kind={p.params.kind as "downloads" | "offline"} />,
    }),
    // Any other path opens the profiles.
    { path: "*", component: () => (replace(appRoot, 0), undefined) },
  ],
});

/** Typed URLs of the screens, under the root: `paths.title(id)`, `paths.watch(id, episode)`. */
export const paths = Router.paths;

/** The player's URL: `paths.watch(id)`, or with an episode (or "trailer"). */
export const watchPath = (id: string, episode?: string) => (episode === undefined ? paths.watch(id) : paths.watch(id)(episode));

let navigate: Navigator | undefined;

/** Called once in the router's root layout, where `useNavigate` can be read. */
export function bindNavigation() {
  navigate = useNavigate();
}

/** How many history entries the app has added above the one it was opened at. */
export const depth = (): number => (typeof history.state?.ott === "number" ? history.state.ott : 0);

const replace = (to: string, at = depth()) => {
  forgetFocus(to, at);
  navigate!(to, { replace: true, state: { ott: at } });
};

/** Opens `to` over the current screen; Back returns. */
export function push(to: string | { toString(): string }) {
  const at = depth() + 1;
  forgetFocus(String(to), at);
  navigate!(String(to), { state: { ott: at } });
}

/** Shows a top-bar section in place of the current screen; Back from it leads home. */
export const showSection = (section: Section) => replace(appRoot + section);

/** Starts over at `to` (picking a profile): Back from there does not return to the screens before. */
export function reset(to: string | { toString(): string }) {
  const steps = depth();
  if (steps === 0) return replace(String(to), 0);
  addEventListener("popstate", () => replace(String(to), 0), { once: true });
  history.go(-steps);
}

/**
 * Back: the previous history entry while the app has added some; on the entry it was opened at,
 * the screen's parent in its place. Returns false on a screen without one (profiles, home).
 */
export function back(): boolean {
  if (depth() > 0) {
    history.back();
    return true;
  }
  const match = Router.match(location.pathname).at(-1);
  const parent = match?.info?.parent?.(match.params);
  if (parent === undefined) return false;
  navigate!(appRoot + parent, { replace: true, state: { ott: 0 } });
  return true;
}
