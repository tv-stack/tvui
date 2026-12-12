// The math of looping animations (a spinner, a pulsing placeholder, a sweeping highlight): where a
// loop is at a given time, and what that phase looks like. Plain numbers: an adapter's frame clock,
// or a timer, supplies the time.

export interface LoopTiming {
  /** One cycle, in milliseconds. Below 1 counts as 1. */
  period: number;
  /** When the loop started, in the clock's milliseconds. Default 0: every loop with the same period runs in step. */
  start?: number;
  /** Play one cycle and stay at its end (phase 1). */
  once?: boolean;
}

/** Where a loop is at `time`: its phase, from 0 (inclusive) to 1 (exclusive, or exactly 1 once a single cycle has ended). */
export function loopPhase(time: number, timing: LoopTiming): number {
  const period = Math.max(1, timing.period);
  const elapsed = Math.max(0, time - (timing.start ?? 0));
  if (timing.once && elapsed >= period) return 1;
  return (elapsed % period) / period;
}

/**
 * A pulse: opacity that falls from `max` to `min` and back over one cycle, smoothly (a cosine), as
 * a loading placeholder breathes. `pulse(0) === max`, `pulse(0.5) === min`.
 */
export function pulse(phase: number, min = 0.5, max = 1): number {
  return min + ((max - min) * (1 + Math.cos(2 * Math.PI * phase))) / 2;
}

/**
 * Where `count` dots of `dot` pixels sit on a ring that fits a `size` square: the top-left corner of
 * each dot, in the square's coordinates, clockwise from twelve o'clock.
 */
export function ringPoints(count: number, size: number, dot: number): { x: number; y: number }[] {
  const n = Math.max(1, Math.floor(count));
  const radius = (size - dot) / 2;
  return Array.from({ length: n }, (_, i) => {
    const angle = (2 * Math.PI * i) / n - Math.PI / 2;
    return { x: Math.round((radius + radius * Math.cos(angle)) * 100) / 100, y: Math.round((radius + radius * Math.sin(angle)) * 100) / 100 };
  });
}

/**
 * The opacity of dot `index` of `count` in a spinner at `phase`: the lead dot is at `max`, the ones
 * behind it fade towards `min`, and the lead moves one dot per `1 / count` of the cycle. Stepped, so
 * a renderer only redraws when the lead moves.
 */
export function spinnerAlpha(index: number, count: number, phase: number, min = 0.2, max = 1): number {
  const n = Math.max(1, Math.floor(count));
  const lead = Math.floor((((phase % 1) + 1) % 1) * n);
  const behind = (lead - index + n) % n;
  return Math.round((max - ((max - min) * behind) / Math.max(1, n - 1)) * 1000) / 1000;
}

/**
 * The highlight band of a sweep (a shimmer) across `width` pixels at `phase`: its left edge and its
 * width (`2 * halfWidth`). It starts fully before the left edge and ends fully past the right one,
 * or the other way round with `reverse`.
 */
export function sweepBand(phase: number, width: number, halfWidth: number, reverse = false): { x: number; width: number } {
  const p = Math.max(0, Math.min(1, phase));
  const band = 2 * Math.max(1, halfWidth);
  const travel = width + band;
  const x = -band + (reverse ? 1 - p : p) * travel;
  return { x, width: band };
}
