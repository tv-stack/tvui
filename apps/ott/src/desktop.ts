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
//
// On a phone or a tablet (isTouch) the same rules hold, with a stage sized for the phone (stageFor:
// half a CSS pixel per stage pixel, at least 960x540, so text reads at a phone's sizes), a canvas
// within a pixel budget (pixelRatioFor), and the finger through the adapter's `touch` (see ./main).

export type InputMode = "key" | "pointer";

const KEYS = /^(Arrow|Enter$|Escape$|Backspace$|Back$|GoBack$)/;

// The user agents of TVs and set-top boxes: a mouse there is a pointer remote, not a desktop.
const TV = /Web0S|webOS|Tizen|SMART-TV|SmartTV|HbbTV|VIDAA|AFT[A-Z]|CrKey|Android TV/i;

/** A desktop browser: a fine pointer that hovers, on something that is not a TV. */
export const isDesktop = () =>
  typeof navigator !== "undefined" && !TV.test(navigator.userAgent) && typeof matchMedia === "function" && matchMedia("(hover: hover) and (pointer: fine)").matches;

/**
 * A phone or a tablet: a coarse pointer (a finger), on something that is not a TV. It gets the
 * touch stage below and the `touch` extension (see ./touch).
 */
export const isTouch = () => typeof navigator !== "undefined" && !TV.test(navigator.userAgent) && typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;

/**
 * Something with a touch screen, whatever its main pointer: a phone, a tablet, and a laptop or a
 * desktop with a touch screen beside its mouse. Read from what the device can do (its touch points,
 * or any coarse pointer), never from its user agent or its size. It gets the `touch` extension, so a
 * finger swipes and glides there too, and the mouse still works beside it.
 */
export const hasTouch = () =>
  typeof navigator !== "undefined" &&
  !TV.test(navigator.userAgent) &&
  ((navigator.maxTouchPoints ?? 0) > 0 || (typeof matchMedia === "function" && matchMedia("(any-pointer: coarse)").matches));

/** The least stage a phone or a tablet lays out to: narrower than a TV's, so its text is not tiny. */
export const TOUCH_MIN = { width: 960, height: 540 };
/** CSS pixels per stage pixel on a phone or a tablet: the theme's 30px body text reads at 15px. */
export const TOUCH_SCALE = 0.5;
/** The most device pixels per CSS pixel the canvas draws at on a phone or a tablet. */
export const TOUCH_MAX_DPR = 2;
/** The most device pixels the canvas holds on a phone or a tablet (2560x1440). */
export const TOUCH_MAX_PIXELS = 2560 * 1440;

/**
 * The stage's scale (CSS pixels per stage pixel) and size for an area. A TV or a desktop: the scale
 * that fits 1920x1080, the side the window has to spare growing the stage. A phone or a tablet:
 * {@link TOUCH_SCALE}, smaller when the area cannot hold {@link TOUCH_MIN} at it (a phone held
 * upright gets a stage 960 wide and as tall as the phone allows). The screens lay out to the size.
 */
export function stageFor(width: number, height: number, touch: boolean) {
  const ratio = touch ? Math.min(TOUCH_SCALE, width / TOUCH_MIN.width, height / TOUCH_MIN.height) : Math.min(width / 1920, height / 1080);
  return { ratio, width: width / ratio, height: height / ratio };
}

/**
 * The canvas's device pixels per CSS pixel: the screen's, and on a phone or a tablet at most
 * {@link TOUCH_MAX_DPR} and within {@link TOUCH_MAX_PIXELS}, so a 3x phone does not hold a canvas of
 * nine pixels per CSS pixel (its text still reads sharp at 2x).
 */
export function pixelRatioFor(width: number, height: number, dpr: number, touch: boolean): number {
  if (!touch) return dpr;
  return Math.max(1, Math.min(dpr, TOUCH_MAX_DPR, Math.sqrt(TOUCH_MAX_PIXELS / (width * height))));
}

const touch = isTouch();

/**
 * The stage, fixed until the window changes size: its scale (CSS pixels per stage pixel), its size
 * in stage pixels, which covers the window exactly (see {@link stageFor}), and the canvas's
 * device pixel ratio. Read once at start: a TV never resizes, so nothing tracks it; on a desktop or
 * a phone the app starts again at the new size (setupDesktop). Screens lay out to it (the blocks
 * read it through `useViewport`), with `inset` on the sides.
 */
export const stage = { ...stageFor(innerWidth, innerHeight, touch), pixelRatio: pixelRatioFor(innerWidth, innerHeight, devicePixelRatio || 1, touch) };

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
  // again when the window's size or zoom changes. A TV never gets here. On a phone or a tablet only
  // a new width counts (it turned): the browser's bars and the on-screen keyboard change the height
  // alone, and the stage stays as it is under them.
  const size = () => (touch ? `${innerWidth}` : `${innerWidth}x${innerHeight}@${devicePixelRatio}`);
  const started = size();
  let resize: ReturnType<typeof setTimeout> | undefined;
  addEventListener("resize", () => {
    clearTimeout(resize);
    resize = setTimeout(() => size() !== started && location.reload(), 300);
  });
}
