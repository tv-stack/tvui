// The app in a desktop browser: it fills the window like a native app. The mouse and the keys stay
// apart: hover only marks the item under the pointer, the keys move the focus, a click moves it too.
//
// - The document never scrolls. The stage is scaled to fit the window (1920x1080 or more stage
//   pixels: the side the window has to spare grows the stage), and the canvas covers the window
//   exactly from its top left corner. Everything scrolls inside the canvas: the screen, the rails and
//   the grids have scroll bars of their own (see ./scrollbars).
// - Two input modes. Moving the mouse switches to pointer mode: the cursor shows, and hovering a
//   control shows its hover look while the focus ring stays put (the kit's usePointer), and the cursor
//   takes its shape as on a web page: `pointer` over what a click presses and over a scroll bar, `grab`
//   over a rail or a grid that drags, `grabbing` while it drags. An arrow key, Enter or Back switches
//   to key mode: the cursor hides (index.html), and the key moves on from the focus.
// - The wheel and the trackpad never reach the browser: they scroll what has a scroll bar under the
//   pointer, and step the other lists under the focus (usePointer maps them to the arrow keys).
//   Ctrl and the wheel, or a pinch, still zoom the page; the stage then starts again at the new size.

export type InputMode = "key" | "pointer";

const KEYS = /^(Arrow|Enter$|Escape$|Backspace$|Back$|GoBack$)/;

// The user agents of TVs and set-top boxes: a mouse there is a pointer remote, not a desktop.
const TV = /Web0S|webOS|Tizen|SMART-TV|SmartTV|HbbTV|VIDAA|AFT[A-Z]|CrKey|Android TV/i;

/** A desktop browser: a fine pointer that hovers, on something that is not a TV. */
export const isDesktop = () =>
  typeof navigator !== "undefined" && !TV.test(navigator.userAgent) && typeof matchMedia === "function" && matchMedia("(hover: hover) and (pointer: fine)").matches;

const ratio = Math.min(innerWidth / 1920, innerHeight / 1080);

/**
 * The stage, fixed until the window changes size: its scale (CSS pixels per stage pixel) and its size
 * in stage pixels, at least 1920x1080, which covers the window exactly. Read once at start: a TV never
 * resizes, so nothing tracks it; on a desktop the app starts again at the new size (setupDesktop).
 * Screens lay out to it (the blocks read it through `useViewport`), with `inset` on the sides.
 */
export const stage = { ratio, width: innerWidth / ratio, height: innerHeight / ratio };

/** The safe area kept on the left and right of every screen: the theme's `spacing.xl`. */
export const inset = 64;

export function setupDesktop(): void {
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

  // The wheel belongs to the canvas: no page scroll, no rubber band, no swipe back. Ctrl (a pinch on a
  // trackpad) still zooms.
  addEventListener(
    "wheel",
    (e) => {
      setMode("pointer");
      if (!e.ctrlKey) e.preventDefault();
    },
    { capture: true, passive: false },
  );

  // @solidtv/renderer fixes the stage's size when it starts (its shaders are built for it): start
  // again when the window's size or zoom changes. Desktop only: a TV never gets here.
  const size = () => `${innerWidth}x${innerHeight}@${devicePixelRatio}`;
  const started = size();
  let resize: ReturnType<typeof setTimeout> | undefined;
  addEventListener("resize", () => {
    clearTimeout(resize);
    resize = setTimeout(() => size() !== started && location.reload(), 300);
  });
}
