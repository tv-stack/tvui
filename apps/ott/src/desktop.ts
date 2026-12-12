// The demo on a desktop browser: the page scrolls like a website, and the mouse and the keys share
// one focus.
//
// - The stage is drawn at the page's width (1920 stage pixels scaled to it), so on a window less wide
//   than 16:9 it is taller than the window: the page then has a normal scrollbar and scrolls natively.
// - Two input modes. Moving the mouse switches to pointer mode: the cursor shows, and hovering a
//   control focuses it (the kit's usePointer). An arrow key, Enter or Back switches to key mode: the
//   cursor hides, and the page scrolls to keep the focused control in view.
// - The wheel and the trackpad scroll the page first, like any page; once the page is at its end in
//   that direction (or cannot scroll), they scroll what has a scroll bar under the pointer (the
//   screen, a rail, a grid: see ./scrollbars), and step the other lists under the focus (usePointer
//   maps them to the arrow keys).
import { createEffect } from "solid-js";
import { Config, activeElement, type ElementNode } from "@solidtv/solid";

export type InputMode = "key" | "pointer";

const KEYS = /^(Arrow|Enter$|Escape$|Backspace$|Back$|GoBack$)/;

// The user agents of TVs and set-top boxes: a mouse there is a pointer remote, not a desktop.
const TV = /Web0S|webOS|Tizen|SMART-TV|SmartTV|HbbTV|VIDAA|AFT[A-Z]|CrKey|Android TV/i;

/** A desktop browser: a fine pointer that hovers, on something that is not a TV. */
export const isDesktop = () =>
  typeof navigator !== "undefined" && !TV.test(navigator.userAgent) && typeof matchMedia === "function" && matchMedia("(hover: hover) and (pointer: fine)").matches;

/** The stage scale for the page's width (without its scrollbar). */
export const stageRatio = () => document.documentElement.clientWidth / 1920;

export function setupDesktop(canvasHost: HTMLElement): void {
  let mode: InputMode = "key";
  const setMode = (next: InputMode) => {
    if (mode === next) return;
    mode = next;
    document.documentElement.dataset.input = next;
  };
  document.documentElement.dataset.input = mode;

  addEventListener("mousemove", () => setMode("pointer"), { passive: true });
  // Real keys only: usePointer turns the wheel into synthetic arrow keys, which stay in pointer mode.
  addEventListener("keydown", (e) => e.isTrusted && KEYS.test(e.key) && setMode("key"), { capture: true });

  // Before usePointer's own wheel listener (on window, bubbling): let the page take the wheel while
  // it can still scroll that way, and stop it there so it does not also step a list.
  addEventListener(
    "wheel",
    (e) => {
      setMode("pointer");
      const page = document.scrollingElement ?? document.documentElement;
      const vertical = Math.abs(e.deltaY) >= Math.abs(e.deltaX);
      const delta = vertical ? e.deltaY : e.deltaX;
      const position = vertical ? page.scrollTop : page.scrollLeft;
      const room = vertical ? page.scrollHeight - page.clientHeight : page.scrollWidth - page.clientWidth;
      const canScroll = delta > 0 ? position < room - 1 : position > 0;
      if (canScroll) e.stopImmediatePropagation();
    },
    { capture: true, passive: true },
  );

  // Key mode: keep the focused control in view, once the list it is in has scrolled into place.
  let pending: ReturnType<typeof setTimeout> | undefined;
  createEffect(activeElement, (node) => {
    if (!node || mode !== "key") return;
    clearTimeout(pending);
    pending = setTimeout(() => reveal(node, canvasHost), Config.animationSettings?.duration ?? 250);
  });

  // The stage scale is fixed when the renderer starts: start again at the new size.
  let width = document.documentElement.clientWidth;
  let resize: ReturnType<typeof setTimeout> | undefined;
  addEventListener("resize", () => {
    clearTimeout(resize);
    resize = setTimeout(() => {
      if (document.documentElement.clientWidth !== width) location.reload();
      width = document.documentElement.clientWidth;
    }, 300);
  });
}

function reveal(node: ElementNode, canvasHost: HTMLElement): void {
  const lng = node.lng as { absY?: number };
  const ratio = stageRatio();
  const top = canvasHost.getBoundingClientRect().top + scrollY + (lng.absY ?? 0) * ratio;
  const bottom = top + (node.height ?? 0) * ratio;
  const margin = 48 * ratio;
  if (bottom + margin > scrollY + innerHeight) scrollTo({ top: bottom + margin - innerHeight, behavior: "smooth" });
  else if (top - margin < scrollY) scrollTo({ top: Math.max(0, top - margin), behavior: "smooth" });
}
