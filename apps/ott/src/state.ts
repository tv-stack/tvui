// What the demo remembers while it runs: the profile, the viewer's list and the settings.
import { createSignal } from "solid-js";
import { profiles } from "./data";

export const [profileId, setProfileId] = createSignal(profiles[0]!.id);
export const profile = () => profiles.find((p) => p.id === profileId()) ?? profiles[0]!;

const [list, setList] = createSignal<ReadonlySet<string>>(new Set(["northern-line", "copper-sky"]));
export const inList = (id: string) => list().has(id);
export function toggleList(id: string) {
  setList((l) => {
    const next = new Set(l);
    if (!next.delete(id)) next.add(id);
    return next;
  });
}

export const [autoplay, setAutoplay] = createSignal(true);
export const [subtitles, setSubtitles] = createSignal(false);
export const [quality, setQuality] = createSignal("Auto");
export const [audio, setAudio] = createSignal("English");

// "Show scroll bars" (desktop only), remembered in the browser: storage can be off or full.
const SCROLL_BARS = "ott.scrollBars";
const stored = (() => {
  try {
    return localStorage.getItem(SCROLL_BARS);
  } catch {
    return null;
  }
})();
export const [showScrollBars, setShowScrollBarsSignal] = createSignal(stored !== "off");
export function setShowScrollBars(on: boolean) {
  setShowScrollBarsSignal(on);
  try {
    localStorage.setItem(SCROLL_BARS, on ? "on" : "off");
  } catch {
    // Not remembered; it still applies until the page reloads.
  }
}
