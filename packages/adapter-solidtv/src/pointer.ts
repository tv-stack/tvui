import { createEffect, createRoot, getOwner, onCleanup, runWithOwner } from "solid-js";
import { rootNode, type ElementNode } from "@solidtv/solid";
import { useMouse } from "@solidtv/solid/primitives";
import type { PointerOptions } from "@tvui-kit/base";
import { usePresses } from "./press";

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
    const root = (options.root as ElementNode | undefined) ?? rootNode;
    const respectClipping = options.respectClipping ?? false;
    // First, so a press a field takes is the field's before useMouse sees it.
    usePresses(root, respectClipping);
    useMouse(root, options.throttle ?? 100, { respectClipping });
    useHorizontalWheel();
    return dispose;
  });
}

/**
 * The adapter's pointer: @solidtv/solid's `useMouse` (hover focuses, a click presses like Enter,
 * the vertical wheel sends Up/Down), a sideways wheel as Left/Right, and presses and drags by mouse
 * and touch for a Focusable with `onPointerDown` (see ./press). Apps call the kit's
 * `usePointer`, which lands here; it needs `useFocusManager` running.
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
