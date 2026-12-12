// Grid layout editing: moving and resizing an area while the others make room, compaction, and
// reflowing a layout onto a different number of columns. An opt-in subpath: a grid that is only
// shown and navigated does not ship it.
import { colSpanOf, rowSpanOf, gridReadingOrder, gridRowCount, type GridArea } from "../grid";
import type { Direction } from "../list";

/** Where areas float to after an edit: up, left, or nowhere (they stay where they are put). */
export type GridCompact = "vertical" | "horizontal" | "none";

export interface GridEditOptions {
  /** Number of columns. */
  cols: number;
  /** Default `"vertical"`. */
  compact?: GridCompact;
  /** Refuse an edit that would overlap another area, instead of pushing that area away. */
  preventCollision?: boolean;
  /** Rows the grid may not grow past. Default: no limit. */
  maxRows?: number;
}

/** Whether two areas share a cell. */
export function areasCollide(a: GridArea, b: GridArea): boolean {
  return (
    a.id !== b.id &&
    a.col < b.col + colSpanOf(b) &&
    b.col < a.col + colSpanOf(a) &&
    a.row < b.row + rowSpanOf(b) &&
    b.row < a.row + rowSpanOf(a)
  );
}

const clampSpan = (value: number, min = 1, max = Infinity) => Math.max(Math.max(1, min), Math.min(max, value));

/** Floats every area that is not locked up (or left) as far as it goes without overlapping. */
export function compactAreas<A extends GridArea>(areas: readonly A[], cols: number, compact: GridCompact = "vertical"): A[] {
  if (compact === "none") return [...areas];
  const placed: A[] = areas.filter((a) => a.locked);
  const order =
    compact === "vertical"
      ? gridReadingOrder(areas)
      : [...areas].sort((a, b) => a.col - b.col || a.row - b.row);
  const out = new Map<string, A>(placed.map((a) => [a.id, a]));
  for (const area of order) {
    if (area.locked) continue;
    let moved = { ...area };
    const key = compact === "vertical" ? "row" : "col";
    while (moved[key] > 0) {
      const next = { ...moved, [key]: moved[key] - 1 };
      if (placed.some((p) => areasCollide(next, p))) break;
      moved = next;
    }
    // Still overlapping (e.g. after a push), move on until it fits.
    while (placed.some((p) => areasCollide(moved, p))) {
      if (compact === "horizontal" && moved.col + colSpanOf(moved) < cols) moved = { ...moved, col: moved.col + 1 };
      else moved = { ...moved, row: moved.row + 1, ...(compact === "horizontal" ? { col: 0 } : {}) };
    }
    placed.push(moved);
    out.set(moved.id, moved);
  }
  return areas.map((a) => out.get(a.id)!);
}

// Pushes every area overlapping `moved` below it, and those it then overlaps, in turn.
// `null` when a locked area is in the way.
function pushDown<A extends GridArea>(areas: A[], moved: A): A[] | null {
  const queue = [moved];
  let out = areas;
  for (let guard = 0; queue.length && guard < 10_000; guard++) {
    const mover = queue.shift()!;
    const hit = gridReadingOrder(out.filter((a) => areasCollide(a, mover)));
    for (const other of hit) {
      if (other.locked) return null;
      const pushed = { ...other, row: mover.row + rowSpanOf(mover) };
      out = out.map((a) => (a.id === other.id ? pushed : a));
      queue.push(pushed);
    }
  }
  return out;
}

// An area that a move lands on first tries to swap into the room the move left behind.
function swapInto<A extends GridArea>(areas: A[], mover: A, from: GridArea, cols: number): A[] {
  const dx = Math.sign(mover.col - from.col);
  const dy = Math.sign(mover.row - from.row);
  let out = areas;
  for (const other of gridReadingOrder(areas.filter((a) => areasCollide(a, mover)))) {
    if (other.locked) continue;
    const swapped = { ...other, col: other.col - dx * colSpanOf(mover), row: other.row - dy * rowSpanOf(mover) };
    if (swapped.col < 0 || swapped.row < 0 || swapped.col + colSpanOf(swapped) > cols) continue;
    if (out.some((a) => a.id !== other.id && areasCollide(a, swapped))) continue;
    out = out.map((a) => (a.id === other.id ? swapped : a));
  }
  return out;
}

function place<A extends GridArea>(areas: readonly A[], next: A, from: A, options: GridEditOptions): A[] {
  const compact = options.compact ?? "vertical";
  const others = areas.filter((a) => a.id !== next.id);
  const collides = others.some((a) => areasCollide(a, next));
  if (collides && (options.preventCollision || others.some((a) => a.locked && areasCollide(a, next)))) return [...areas];
  let out = areas.map((a) => (a.id === next.id ? next : a));
  if (collides && (next.col !== from.col || next.row !== from.row)) out = swapInto(out, next, from, options.cols);
  if (out.some((a) => areasCollide(a, next))) {
    const pushed = pushDown(out, next);
    if (!pushed) return [...areas];
    out = pushed;
  }
  // Compact everything else first, then the edited area joins wherever it now fits.
  const compacted = compactAreas(out, options.cols, compact);
  if (options.maxRows !== undefined && compacted.some((a) => a.row + rowSpanOf(a) > options.maxRows!)) return [...areas];
  return compacted;
}

/**
 * The layout with area `id` moved to `to` (its top-left cell), clamped inside the columns. Areas
 * in the way are pushed down, then everything compacts. Returns the layout unchanged when the area
 * is locked, or the move is refused (`preventCollision`, a locked area in the way, `maxRows`).
 */
export function moveArea<A extends GridArea>(areas: readonly A[], id: string, to: { col: number; row: number }, options: GridEditOptions): A[] {
  const area = areas.find((a) => a.id === id);
  if (!area || area.locked) return [...areas];
  const col = Math.max(0, Math.min(options.cols - colSpanOf(area), Math.round(to.col)));
  const row = Math.max(0, Math.round(to.row));
  if (col === area.col && row === area.row) return [...areas];
  return place(areas, { ...area, col, row }, area, options);
}

/**
 * The layout with area `id` resized to `size` (in cells), kept within its min and max spans and
 * the columns right of it. Areas in the way are pushed down, then everything compacts.
 */
export function resizeArea<A extends GridArea>(
  areas: readonly A[],
  id: string,
  size: { colSpan: number; rowSpan: number },
  options: GridEditOptions,
): A[] {
  const area = areas.find((a) => a.id === id);
  if (!area || area.locked) return [...areas];
  const colSpan = Math.min(options.cols - area.col, clampSpan(Math.round(size.colSpan), area.minColSpan, area.maxColSpan));
  const rowSpan = clampSpan(Math.round(size.rowSpan), area.minRowSpan, area.maxRowSpan);
  if (colSpan === colSpanOf(area) && rowSpan === rowSpanOf(area)) return [...areas];
  return place(areas, { ...area, colSpan, rowSpan }, area, options);
}

/**
 * One arrow key's worth of editing: `move` shifts area `id` one cell that way, `resize` grows
 * (Right, Down) or shrinks (Left, Up) it by one cell. The layout unchanged when it cannot.
 */
export function nudgeArea<A extends GridArea>(
  areas: readonly A[],
  id: string,
  direction: Direction,
  mode: "move" | "resize",
  options: GridEditOptions,
): A[] {
  const area = areas.find((a) => a.id === id);
  if (!area) return [...areas];
  const dx = direction === "right" ? 1 : direction === "left" ? -1 : 0;
  const dy = direction === "down" ? 1 : direction === "up" ? -1 : 0;
  if (mode === "resize") return resizeArea(areas, id, { colSpan: colSpanOf(area) + dx, rowSpan: rowSpanOf(area) + dy }, options);
  let out = moveArea(areas, id, { col: area.col + dx, row: area.row + dy }, options);
  // A step that compaction undoes (onto a taller area, which cannot swap): go further that way.
  const rows = gridRowCount(areas);
  for (let row = area.row + dy * 2; dy !== 0 && row >= 0 && row <= rows && sameSpot(out, area); row += dy) {
    out = moveArea(areas, id, { col: area.col, row }, options);
  }
  return out;
}

const sameSpot = (areas: readonly GridArea[], area: GridArea) => {
  const now = areas.find((a) => a.id === area.id);
  return !!now && now.col === area.col && now.row === area.row;
};

/**
 * Lays `areas` out again on `cols` columns (a narrower screen, say): spans are clamped to fit, and
 * areas are placed in reading order at the first cell where they fit.
 */
export function reflowAreas<A extends GridArea>(areas: readonly A[], cols: number): A[] {
  const placed: A[] = [];
  for (const area of gridReadingOrder(areas)) {
    const colSpan = Math.min(cols, colSpanOf(area));
    let next = { ...area, colSpan, col: Math.min(area.col, cols - colSpan), row: 0 };
    for (let row = 0, found = false; !found; row++) {
      for (let col = 0; col + colSpan <= cols; col++) {
        const at = { ...next, col, row };
        if (!placed.some((p) => areasCollide(at, p))) {
          next = at;
          found = true;
          break;
        }
      }
    }
    placed.push(next);
  }
  const byId = new Map(placed.map((a) => [a.id, a]));
  return areas.map((a) => byId.get(a.id)!);
}
