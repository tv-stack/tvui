// Radio buttons and ratings: what each announces, and a rating's value from keys and the pointer.
import { clamp } from "./range";

export interface RadioLabelState {
  checked: boolean;
  /** Its place in its group, from 0, and the group's size: read as "2 of 3". */
  index?: number;
  count?: number;
  disabled?: boolean;
  /** Read last: a description under the label. */
  description?: string;
}

/** What the announcer reads for a radio button: `"Wi-Fi, radio button, selected, 1 of 3"`. */
export function radioLabel(label: string | undefined, state: RadioLabelState): string | undefined {
  if (label === undefined) return undefined;
  const parts = [label, "radio button", state.checked ? "selected" : "not selected"];
  if (state.index !== undefined && state.count) parts.push(`${state.index + 1} of ${state.count}`);
  if (state.disabled) parts.push("disabled");
  if (state.description) parts.push(state.description);
  return parts.join(", ");
}

export interface RatingRange {
  /** The number of items (stars). Default 5. */
  count?: number;
  /** Values in halves: 3.5. Default `false`. */
  half?: boolean;
}

/** `value` on the rating's grid (whole items, or halves) and between 0 and `count`. */
export function snapRating(value: number, { count = 5, half = false }: RatingRange): number {
  const unit = half ? 0.5 : 1;
  return clamp(Math.round(value / unit) * unit, 0, count);
}

/** The rating `steps` units (an item, or a half) away from `value`. */
export function stepRating(value: number, steps: number, range: RatingRange): number {
  return snapRating(value + steps * (range.half ? 0.5 : 1), range);
}

/**
 * The rating a pointer at `x` across a row `width` wide gives: the item under it, its left half
 * with `half`. A point left of the first item gives 0.
 */
export function ratingAt(x: number, width: number, range: RatingRange): number {
  const count = range.count ?? 5;
  if (width <= 0) return 0;
  const at = clamp(x / width, 0, 1) * count;
  if (at <= 0) return 0;
  return range.half ? clamp(Math.ceil(at * 2) / 2, 0.5, count) : clamp(Math.ceil(at), 1, count);
}

/**
 * The rating after a press on value `pressed`: that value, or 0 when it is the current one and the
 * rating is `clearable` (a second press on the same star clears it).
 */
export function pressRating(current: number, pressed: number, clearable = true): number {
  return clearable && pressed === current ? 0 : pressed;
}

/** How full item `index` (from 0) is at `value`: 1, 0.5 or 0. */
export function ratingFill(value: number, index: number): number {
  return clamp(value - index, 0, 1) >= 1 ? 1 : value - index >= 0.5 ? 0.5 : 0;
}

/** What the announcer reads for a rating: `"Your rating, 3.5 of 5 stars"`, or `"Your rating, not rated, 5 stars"`. */
export function ratingLabel(label: string | undefined, value: number, count = 5, unit = "stars", readOnly = false): string {
  const parts: (string | undefined)[] = [label];
  parts.push(value > 0 ? `${value} of ${count} ${unit}` : `not rated, ${count} ${unit}`);
  if (readOnly) parts.push("read only");
  return parts.filter(Boolean).join(", ");
}
