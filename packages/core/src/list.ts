export type Orientation = "horizontal" | "vertical";
export type Direction = "up" | "down" | "left" | "right";

/** +1 or -1 when `direction` moves along a list of `orientation`, else 0 (the list does not handle it). */
export function listStep(orientation: Orientation, direction: Direction): -1 | 0 | 1 {
  if (orientation === "horizontal") return direction === "right" ? 1 : direction === "left" ? -1 : 0;
  return direction === "down" ? 1 : direction === "up" ? -1 : 0;
}

export interface ListMove {
  /** Number of items. */
  count: number;
  /** The selected index, or -1 for none. */
  from: number;
  /** +1 or -1. */
  step: -1 | 1;
  /** Past either end, continue from the other one. */
  wrap?: boolean;
  /** Whether focus may land on the item; a disabled item is skipped. Default: every item. */
  enabled?: (index: number) => boolean;
}

/**
 * The index focus moves to from `from` in the direction of `step`, skipping items that are not
 * enabled, or `null` when there is none (an end of the list without `wrap`, or nothing enabled).
 */
export function nextListIndex({ count, from, step, wrap = false, enabled = () => true }: ListMove): number | null {
  let index = from;
  for (let tried = 0; tried < count; tried++) {
    index += step;
    if (index < 0 || index >= count) {
      if (!wrap) return null;
      index = (index + count) % count;
    }
    if (index === from) return null;
    if (enabled(index)) return index;
  }
  return null;
}
