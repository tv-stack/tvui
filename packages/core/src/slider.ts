// A slider's value logic: one value, or a range of two, moved by keys and by a pointer on the track.
import { clamp, ratioToValue, snapToStep, stepBy, valueToRatio, type NumberRange, type RangeScale } from "./range";

/** One value, or the two ends of a range. */
export type SliderValue = number | readonly [number, number];

export interface SliderRange extends NumberRange {
  scale?: RangeScale;
  /** A range's ends stay at least this far apart. Default 0. */
  minGap?: number;
}

/** The thumbs of a value: one for a number, two for a range. */
export const sliderThumbs = (value: SliderValue): number[] => (typeof value === "number" ? [value] : [value[0], value[1]]);

/** `thumbs` back in the shape of `like`: a number, or a range. */
export const sliderValueOf = (thumbs: readonly number[], like: SliderValue): SliderValue =>
  typeof like === "number" ? thumbs[0]! : ([thumbs[0]!, thumbs[1]!] as const);

/** The value snapped to the step, each thumb in the range, a range in order and `minGap` apart. */
export function normalizeSlider(value: SliderValue, range: SliderRange): SliderValue {
  const thumbs = sliderThumbs(value).map((v) => snapToStep(v, range));
  if (thumbs.length === 2) {
    thumbs.sort((a, b) => a - b);
    const gap = range.minGap ?? 0;
    if (thumbs[1]! - thumbs[0]! < gap) thumbs[1] = Math.min(Math.max(range.min, range.max), thumbs[0]! + gap);
  }
  return sliderValueOf(thumbs, value);
}

/**
 * `thumb` moved to `to`, kept in the range and on the step; a range's thumb stops at the other one
 * (`minGap` before it), so the ends never cross.
 */
export function moveThumb(value: SliderValue, thumb: number, to: number, range: SliderRange): SliderValue {
  const thumbs = sliderThumbs(value);
  let next = snapToStep(to, range);
  if (thumbs.length === 2) {
    const gap = range.minGap ?? 0;
    next = thumb === 0 ? Math.min(next, thumbs[1]! - gap) : Math.max(next, thumbs[0]! + gap);
    next = clamp(next, range.min, range.max);
  }
  thumbs[thumb] = next;
  return sliderValueOf(thumbs, value);
}

/** `thumb` moved `steps` steps (negative: down). */
export function stepThumb(value: SliderValue, thumb: number, steps: number, range: SliderRange): SliderValue {
  return moveThumb(value, thumb, stepBy(sliderThumbs(value)[thumb] ?? range.min, steps, range), range);
}

/**
 * The thumb a press at `ratio` along the track takes: the nearer one; between two thumbs on the same
 * spot, the one that can move that way.
 */
export function nearestThumb(value: SliderValue, ratio: number, range: SliderRange): number {
  const thumbs = sliderThumbs(value);
  if (thumbs.length < 2) return 0;
  const at = thumbs.map((v) => valueToRatio(v, range, range.scale));
  const d0 = Math.abs(ratio - at[0]!);
  const d1 = Math.abs(ratio - at[1]!);
  if (d0 === d1) return ratio < at[0]! ? 0 : 1;
  return d0 < d1 ? 0 : 1;
}

/** The value a pointer at `ratio` along the track gives `thumb`. */
export function thumbAtRatio(value: SliderValue, thumb: number, ratio: number, range: SliderRange): SliderValue {
  return moveThumb(value, thumb, ratioToValue(ratio, range, range.scale), range);
}

export interface SliderLabelState {
  value: SliderValue;
  /** How a value is read: `(v) => \`${v}%\``. Default: the number. */
  format?: (value: number) => string;
  /** The thumb the remote moves, for a range. */
  active?: number;
  disabled?: boolean;
}

/**
 * What the announcer reads for a slider: `"Volume, slider, 40"`, or for a range
 * `"Price, range slider, 20 to 80, adjusting maximum"`.
 */
export function sliderLabel(label: string | undefined, state: SliderLabelState): string {
  const format = state.format ?? String;
  const thumbs = sliderThumbs(state.value);
  const parts: (string | undefined)[] = [label];
  if (thumbs.length === 2) {
    parts.push("range slider", `${format(thumbs[0]!)} to ${format(thumbs[1]!)}`);
    if (state.active !== undefined) parts.push(state.active === 0 ? "adjusting minimum" : "adjusting maximum");
  } else parts.push("slider", format(thumbs[0]!));
  if (state.disabled) parts.push("disabled");
  return parts.filter((p) => p !== undefined && p !== "").join(", ");
}
