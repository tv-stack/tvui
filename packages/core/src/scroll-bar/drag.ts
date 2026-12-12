// The arithmetic of drag scrolling: when a press becomes a drag, where the content goes while it
// follows the pointer, how fast it was going on release, how far inertia carries it, and the item a
// snapping list settles on. Pure; part of `@tvui-kit/core/scroll-bar`.
import { maxScroll, type ScrollMetrics } from "./index";

/** How far, in stage pixels, a press moves before it is a drag (and no longer a click). */
export const DRAG_THRESHOLD = 6;

/**
 * How far, in CSS pixels, a finger moves before its press is a drag (and no longer a tap). A finger
 * jitters more than a mouse, and a phone's stage pixels are small, so it is counted on the screen.
 */
export const TOUCH_SLOP = 10;

/** Whether a press that moved by (`dx`, `dy`) is a drag. */
export function isDrag(dx: number, dy: number, threshold = DRAG_THRESHOLD): boolean {
  return Math.hypot(dx, dy) > threshold;
}

/** The axis a drag that moved by (`dx`, `dy`) scrolls: the one it moved most along. */
export function dragAxis(dx: number, dy: number): "horizontal" | "vertical" {
  return Math.abs(dx) > Math.abs(dy) ? "horizontal" : "vertical";
}

/**
 * The offset while a drag follows the pointer 1:1: the offset at the press (`start.offset`) moved
 * back by how far the pointer moved along the axis (`moved`), kept within the scroll room (or where
 * the list already was past an end). The content stays under the pointer: past an end it waits there
 * until the pointer comes back.
 */
export function dragOffset(start: ScrollMetrics, moved: number): number {
  const low = Math.min(0, start.offset);
  const high = Math.max(maxScroll(start), start.offset);
  return Math.min(high, Math.max(low, start.offset - moved));
}

/** A pointer position along the drag's axis, at a time in milliseconds. */
export interface DragSample {
  time: number;
  at: number;
}

/** How far back, in milliseconds, the release velocity looks. */
export const VELOCITY_WINDOW = 100;

/**
 * The pointer's velocity at release, in pixels per millisecond along the axis: from the oldest
 * sample in the last `window` ms to the newest. 0 with fewer than two samples there, or when the
 * pointer rested before it let go.
 */
export function releaseVelocity(samples: readonly DragSample[], window = VELOCITY_WINDOW): number {
  const last = samples[samples.length - 1];
  if (!last) return 0;
  let first = last;
  for (let i = samples.length - 2; i >= 0 && last.time - samples[i]!.time <= window; i--) first = samples[i]!;
  const dt = last.time - first.time;
  return dt > 0 ? (last.at - first.at) / dt : 0;
}

/** The time constant of inertia, in milliseconds: the speed falls to 37% after it. */
export const INERTIA_TIME = 325;

/**
 * The time constant of a finger's fling, in milliseconds: a phone's own scrolling slows by about 0.2%
 * a millisecond (0.998 per ms), so a flick glides on further than a mouse's drag does.
 */
export const TOUCH_INERTIA_TIME = 500;

/** Under this speed (pixels per millisecond) inertia stops. */
export const INERTIA_STOP = 0.02;

/**
 * How far inertia has carried the content `elapsed` ms after a release at `velocity` (pixels per
 * millisecond): the speed decays exponentially, so it travels `velocity * tau` in all.
 */
export function inertiaDistance(velocity: number, elapsed: number, tau = INERTIA_TIME): number {
  return velocity * tau * (1 - Math.exp(-elapsed / tau));
}

/** Whether inertia from `velocity` has slowed under {@link INERTIA_STOP} after `elapsed` ms. */
export function inertiaDone(velocity: number, elapsed: number, tau = INERTIA_TIME): boolean {
  return Math.abs(velocity * Math.exp(-elapsed / tau)) < INERTIA_STOP;
}

/**
 * The offset a snapping list settles on: of the items' starts (`starts`, in content coordinates,
 * each kept within the scroll room), the one nearest to where inertia would carry the content.
 */
export function snapScroll(metrics: ScrollMetrics, starts: readonly number[], velocity: number, tau = INERTIA_TIME): number {
  const max = maxScroll(metrics);
  const aim = metrics.offset + velocity * tau;
  let best = Math.min(max, Math.max(0, aim));
  let distance = Infinity;
  for (const s of starts) {
    const at = Math.min(max, Math.max(0, s));
    if (Math.abs(at - aim) < distance) [best, distance] = [at, Math.abs(at - aim)];
  }
  return best;
}
