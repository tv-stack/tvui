// A screen stack in a signal: opening a title pushes it, Back pops it, a top-bar section replaces
// the stack. Small on purpose: a TV app has few screens and one way back.
import { createSignal } from "solid-js";

export type Section = "home" | "movies" | "series" | "search" | "settings";

export type Route =
  | { name: "profiles" }
  | { name: Section }
  | { name: "title"; id: string }
  | { name: "player"; id: string; episodeId?: string }
  | { name: "message"; kind: "downloads" | "offline" };

const [stack, setStack] = createSignal<Route[]>([{ name: "profiles" }]);

export const route = () => stack()[stack().length - 1]!;
export const depth = () => stack().length;

/** Opens `to` over the current screen; Back returns. */
export const push = (to: Route) => setStack((s) => [...s, to]);

/** Shows a top-bar section, with Home under it so Back leads home. */
export const showSection = (section: Section) => setStack(section === "home" ? [{ name: "home" }] : [{ name: "home" }, { name: section }]);

/** Starts over at `to` (picking a profile). */
export const reset = (to: Route) => setStack([to]);

/** Back: the previous screen. Returns false at the bottom of the stack. */
export function back(): boolean {
  if (stack().length <= 1) return false;
  setStack((s) => s.slice(0, -1));
  return true;
}
