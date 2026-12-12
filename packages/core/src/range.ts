// Numbers on a range: what a Slider, a Rating and a Number Input share. Clamping, snapping to a
// step without float noise, stepping in a direction, and the place of a value along a track.

/** A range of numbers and the step between allowed values. */
export interface NumberRange {
  min: number;
  max: number;
  /** The distance between allowed values, from `min`. `0` or less allows every value. Default 1. */
  step?: number;
}

/** How a value maps onto a track: evenly (`linear`), or with more room for small values (`log`, needs `min > 0`). */
export type RangeScale = "linear" | "log";

/** `value` kept between `min` and `max` (a range given the wrong way round is read the right way). */
export function clamp(value: number, min: number, max: number): number {
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  return Math.min(hi, Math.max(lo, value));
}

/** The number of decimals `n` is written with: 2 for 0.25, 0 for 5, 3 for 1e-3. */
export function decimals(n: number): number {
  if (!Number.isFinite(n)) return 0;
  const [mantissa = "", exponent] = String(n).toLowerCase().split("e");
  const fraction = mantissa.split(".")[1]?.length ?? 0;
  return Math.max(0, fraction - (exponent ? Number(exponent) : 0));
}

/** `n` rounded to `places` decimals, without float noise: `0.1 + 0.2` gives `0.3`. */
export function roundTo(n: number, places: number): number {
  const p = 10 ** Math.max(0, Math.min(places, 12));
  return Math.round(n * p) / p;
}

/**
 * The allowed value nearest `value`: in the range, on a step counted from `min`. A `max` that is
 * not on a step stays reachable.
 */
export function snapToStep(value: number, { min, max, step = 1 }: NumberRange): number {
  const v = clamp(value, min, max);
  if (!(step > 0)) return v;
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  const places = Math.max(decimals(step), decimals(lo));
  const snapped = roundTo(lo + Math.round((v - lo) / step) * step, places);
  const below = snapped > hi ? roundTo(snapped - step, places) : snapped;
  // The max is allowed even off the grid: it wins when it is nearer.
  return Math.abs(hi - v) < Math.abs(v - below) ? hi : below;
}

/**
 * The value `steps` steps away from `value` (negative: down), snapped and kept in the range. A value
 * off the step grid moves to the next step in that direction first, as a browser's number field does.
 */
export function stepBy(value: number, steps: number, range: NumberRange): number {
  const step = range.step && range.step > 0 ? range.step : 1;
  const lo = Math.min(range.min, range.max);
  const hi = Math.max(range.min, range.max);
  if (steps === 0) return snapToStep(value, range);
  const places = Math.max(decimals(step), decimals(lo));
  const index = (value - lo) / step;
  const onGrid = Math.abs(index - Math.round(index)) < 1e-9;
  const from = onGrid ? Math.round(index) : steps > 0 ? Math.floor(index) : Math.ceil(index);
  const next = roundTo(lo + (from + steps) * step, places);
  // A max off the grid is still the top: stepping up from the last step reaches it.
  if (next > hi) return hi;
  if (next < lo) return lo;
  return next;
}

/** Where `value` sits along a track from `min` (0) to `max` (1). */
export function valueToRatio(value: number, { min, max }: NumberRange, scale: RangeScale = "linear"): number {
  if (max === min) return 0;
  if (scale === "log" && min > 0 && max > 0) return clamp(Math.log(clamp(value, min, max) / min) / Math.log(max / min), 0, 1);
  return clamp((value - min) / (max - min), 0, 1);
}

/** The value at `ratio` (0 to 1) along a track, snapped to the step. */
export function ratioToValue(ratio: number, range: NumberRange, scale: RangeScale = "linear"): number {
  const r = clamp(ratio, 0, 1);
  const { min, max } = range;
  const raw = scale === "log" && min > 0 && max > 0 ? min * (max / min) ** r : min + r * (max - min);
  return snapToStep(raw, range);
}

/**
 * A key's steps on a range control, or `null` when the key is not one: the arrows along the
 * control's `orientation` one step (Right and Up up), Page Up / Page Down `largeStep` steps,
 * Home and End to the ends. A key across the orientation is left to navigation.
 */
export function rangeKeySteps(
  key: string,
  orientation: "horizontal" | "vertical",
  largeStep = 10,
): { steps: number } | { to: "min" | "max" } | null {
  if (orientation === "horizontal" ? key === "ArrowRight" : key === "ArrowUp") return { steps: 1 };
  if (orientation === "horizontal" ? key === "ArrowLeft" : key === "ArrowDown") return { steps: -1 };
  if (key === "PageUp") return { steps: largeStep };
  if (key === "PageDown") return { steps: -largeStep };
  if (key === "Home") return { to: "min" };
  if (key === "End") return { to: "max" };
  return null;
}

/**
 * How many steps a held key moves at its `repeat`-th repeat: one at first, then faster, up to
 * `max`, so a long range is crossed in a few seconds with the remote. `repeat` 0 is the first press.
 */
export function repeatSteps(repeat: number, max = 10): number {
  if (repeat < 6) return 1;
  if (repeat < 14) return Math.min(max, 2);
  if (repeat < 24) return Math.min(max, 5);
  return Math.max(1, max);
}
