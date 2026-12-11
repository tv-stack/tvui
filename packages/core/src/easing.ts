/** The curves every adapter supports by name. */
export type EasingName = "linear" | "ease" | "ease-in" | "ease-out" | "ease-in-out";

/** A named curve, or the control points `[x1, y1, x2, y2]` of a cubic Bézier, as in CSS `cubic-bezier()`. */
export type Easing = EasingName | readonly [x1: number, y1: number, x2: number, y2: number];

/** The control points of each named curve: the CSS keywords' definitions. */
export const easingCurves: Record<EasingName, readonly [number, number, number, number]> = {
  linear: [0, 0, 1, 1],
  ease: [0.25, 0.1, 0.25, 1],
  "ease-in": [0.42, 0, 1, 1],
  "ease-out": [0, 0, 0.58, 1],
  "ease-in-out": [0.42, 0, 0.58, 1],
};

/** True when `value` is an {@link Easing}. */
export function isEasing(value: unknown): value is Easing {
  if (typeof value === "string") return value in easingCurves;
  return Array.isArray(value) && value.length === 4 && value.every((n) => typeof n === "number" && Number.isFinite(n));
}

/** The easing as a CSS timing function: the name itself, or `cubic-bezier(x1, y1, x2, y2)`. */
export function easingToCss(easing: Easing): string {
  return typeof easing === "string" ? easing : `cubic-bezier(${easing.join(", ")})`;
}

/**
 * The easing as a function of progress, `t` from 0 to 1, for renderers that tween in JavaScript.
 * Solves the Bézier for x with Newton's method, falling back to bisection.
 */
export function easingToFunction(easing: Easing): (t: number) => number {
  const [x1, y1, x2, y2] = typeof easing === "string" ? easingCurves[easing] : easing;
  if (x1 === y1 && x2 === y2) return (t) => t;
  const bezier = (a: number, b: number, t: number) => 3 * a * (1 - t) ** 2 * t + 3 * b * (1 - t) * t ** 2 + t ** 3;
  const slope = (a: number, b: number, t: number) => 3 * a * (1 - t) ** 2 + 6 * (b - a) * (1 - t) * t + 3 * (1 - b) * t ** 2;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const error = bezier(x1, x2, t) - x;
      if (Math.abs(error) < 1e-6) return bezier(y1, y2, t);
      const d = slope(x1, x2, t);
      if (Math.abs(d) < 1e-6) break;
      t -= error / d;
    }
    let lo = 0;
    let hi = 1;
    t = x;
    for (let i = 0; i < 30; i++) {
      if (bezier(x1, x2, t) < x) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return bezier(y1, y2, t);
  };
}
