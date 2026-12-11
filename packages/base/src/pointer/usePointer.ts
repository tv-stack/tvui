import { createEffect, createRoot, getOwner, onCleanup, runWithOwner, type Accessor } from "solid-js";
import { rootNode, type ElementNode } from "@solidtv/solid";
import { useMouse } from "@solidtv/solid/primitives";

export interface PointerOptions {
  /** `false` turns the pointer off for the whole app; an accessor turns it on and off at runtime. Default `true`. */
  enabled?: boolean | Accessor<boolean>;
  /** The node whose subtree the pointer hit-tests. Default: the app's root node. */
  root?: ElementNode;
  /** At most one hover per this many milliseconds while the pointer moves. Default 100. */
  throttle?: number;
  /** Hit-test children drawn outside their parent's bounds; only `clipping` cuts a subtree off. Default `false`. */
  respectClipping?: boolean;
}

// Horizontal wheel steps, throttled as useMouse throttles the vertical ones: the events within
// 250ms come to one key press, 250ms after the first, in the direction of the last.
const WHEEL_THROTTLE = 250;

function keyEvent(type: "keydown" | "keyup", key: string, keyCode: number): KeyboardEvent {
  const event = new KeyboardEvent(type, { key, keyCode, which: keyCode, bubbles: true } as KeyboardEventInit);
  // Old engines (webOS 3.x, Chrome 38) drop key and keyCode from the init dict.
  if (event.key !== key || event.keyCode !== keyCode) {
    Object.defineProperty(event, "key", { get: () => key });
    Object.defineProperty(event, "keyCode", { get: () => keyCode });
    Object.defineProperty(event, "which", { get: () => keyCode });
  }
  return event;
}

/** Maps a sideways wheel or trackpad swipe to Left/Right, as useMouse maps the vertical wheel to Up/Down. */
function useHorizontalWheel(): void {
  let deltaX = 0;
  let pending: ReturnType<typeof setTimeout> | undefined;
  let release: ReturnType<typeof setTimeout> | undefined;
  const step = () => {
    pending = undefined;
    const [key, code] = deltaX < 0 ? ["ArrowLeft", 37] : ["ArrowRight", 39];
    document.body.dispatchEvent(keyEvent("keydown", key as string, code as number));
    clearTimeout(release);
    release = setTimeout(() => document.body.dispatchEvent(keyEvent("keyup", key as string, code as number)), WHEEL_THROTTLE);
  };
  const onWheel = (e: WheelEvent) => {
    // A mostly vertical event is useMouse's to handle.
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    deltaX = e.deltaX;
    pending ??= setTimeout(step, WHEEL_THROTTLE);
  };
  window.addEventListener("wheel", onWheel, { passive: true });
  onCleanup(() => {
    clearTimeout(pending);
    clearTimeout(release);
    window.removeEventListener("wheel", onWheel);
  });
}

function start(options: PointerOptions): () => void {
  return createRoot((dispose) => {
    useMouse(options.root ?? rootNode, options.throttle ?? 100, { respectClipping: options.respectClipping ?? false });
    useHorizontalWheel();
    return dispose;
  });
}

/**
 * Turns on mouse and pointer input (an LG Magic Remote, a desktop mouse, touch) for the app,
 * on top of @solidtv/solid's `useMouse`: hovering a component moves focus to it, a click presses
 * it like Enter, and the wheel sends arrow keys to whatever has focus. Call it once, below
 * `useFocusManager`. Components keep working with the remote alone when it is never called.
 */
export function usePointer(options: PointerOptions = {}): void {
  const enabled = options.enabled ?? true;
  if (typeof enabled !== "function") {
    if (enabled) onCleanup(start(options));
    return;
  }
  // The effect phase has no owner; start under the caller's so useMouse's handlers run in it.
  const owner = getOwner();
  createEffect(enabled, (on) => (on ? runWithOwner(owner, () => start(options)) : undefined));
}
