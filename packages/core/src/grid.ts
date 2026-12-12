// Grid layout arithmetic: areas placed on a grid of equal columns and fixed-height rows, where
// each area sits in pixels, which cell a point falls in, and which area an arrow key moves to.
// Editing (moving and resizing areas) is in the opt-in `@tvui-kit/core/grid-edit`.
import type { Direction } from "./list";

/** One area of a grid layout, in grid cells. */
export interface GridArea {
  /** Unique within the layout. */
  id: string;
  /** First column, from 0. */
  col: number;
  /** First row, from 0. */
  row: number;
  /** Columns it spans. Default 1. */
  colSpan?: number;
  /** Rows it spans. Default 1. */
  rowSpan?: number;
  /** Bounds a resize keeps the spans in. Default: 1 to the grid's size. */
  minColSpan?: number;
  maxColSpan?: number;
  minRowSpan?: number;
  maxRowSpan?: number;
  /** Not moved or resized by an edit, nor pushed out of the way by another area. */
  locked?: boolean;
}

/** The grid's size in pixels. */
export interface GridMetrics {
  /** Number of columns. */
  cols: number;
  /** Width of the whole grid. */
  width: number;
  /** Height of one row. */
  rowHeight: number;
  /** Space between columns and between rows. Default 0. */
  gap?: number;
}

export interface GridRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export const colSpanOf = (a: GridArea) => Math.max(1, a.colSpan ?? 1);
export const rowSpanOf = (a: GridArea) => Math.max(1, a.rowSpan ?? 1);

/** The width of one column. */
export function gridColWidth(m: GridMetrics): number {
  const gap = m.gap ?? 0;
  return Math.max(0, (m.width - gap * (m.cols - 1)) / m.cols);
}

/** Where `area` sits in pixels, from the grid's top-left corner. */
export function gridRect(m: GridMetrics, area: GridArea): GridRect {
  const gap = m.gap ?? 0;
  const col = gridColWidth(m);
  const cs = colSpanOf(area);
  const rs = rowSpanOf(area);
  return {
    x: area.col * (col + gap),
    y: area.row * (m.rowHeight + gap),
    width: cs * col + (cs - 1) * gap,
    height: rs * m.rowHeight + (rs - 1) * gap,
  };
}

/** The number of rows the areas take up. */
export function gridRowCount(areas: readonly GridArea[]): number {
  return areas.reduce((rows, a) => Math.max(rows, a.row + rowSpanOf(a)), 0);
}

/** The grid's height in pixels for `rows` rows (by default the rows the areas take up). */
export function gridHeight(m: GridMetrics, rows: number): number {
  return rows <= 0 ? 0 : rows * m.rowHeight + (rows - 1) * (m.gap ?? 0);
}

/** The cell a point (in pixels from the grid's top-left corner) falls in, clamped to the columns. */
export function gridCellAt(m: GridMetrics, x: number, y: number): { col: number; row: number } {
  const gap = m.gap ?? 0;
  const col = Math.floor(x / (gridColWidth(m) + gap));
  const row = Math.floor(y / (m.rowHeight + gap));
  return { col: Math.max(0, Math.min(m.cols - 1, col)), row: Math.max(0, row) };
}

/** The areas in reading order: by row, then by column. */
export function gridReadingOrder<A extends GridArea>(areas: readonly A[]): A[] {
  return [...areas].sort((a, b) => a.row - b.row || a.col - b.col);
}

/**
 * The area an arrow key moves to from area `from`: the nearest one wholly on that side, preferring
 * one that lines up with it (shares a row for Left/Right, a column for Up/Down), and among equals
 * the one whose middle is nearest. `null` when there is none, so focus may leave the grid.
 */
export function gridNeighbor(areas: readonly GridArea[], from: string, direction: Direction): string | null {
  const a = areas.find((x) => x.id === from);
  if (!a) return null;
  const horizontal = direction === "left" || direction === "right";
  const forward = direction === "right" || direction === "down";
  // Ranges along the move's axis (main) and across it (cross), in cells.
  const main = (x: GridArea) => (horizontal ? [x.col, x.col + colSpanOf(x)] : [x.row, x.row + rowSpanOf(x)]) as [number, number];
  const cross = (x: GridArea) => (horizontal ? [x.row, x.row + rowSpanOf(x)] : [x.col, x.col + colSpanOf(x)]) as [number, number];
  const [aStart, aEnd] = main(a);
  const [cStart, cEnd] = cross(a);
  let best: string | null = null;
  let bestScore: [number, number, number] | null = null;
  for (const b of areas) {
    if (b.id === from) continue;
    const [bStart, bEnd] = main(b);
    const distance = forward ? bStart - aEnd : aStart - bEnd;
    if (distance < 0) continue;
    const [dStart, dEnd] = cross(b);
    const overlap = Math.min(cEnd, dEnd) - Math.max(cStart, dStart);
    const off = Math.abs(dStart + dEnd - (cStart + cEnd)) / 2;
    const score: [number, number, number] = [overlap > 0 ? 0 : 1, distance, off];
    if (!bestScore || lexLess(score, bestScore)) {
      best = b.id;
      bestScore = score;
    }
  }
  return best;
}

function lexLess(a: readonly number[], b: readonly number[]): boolean {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i]! < b[i]!;
  return false;
}

/** What a grid area says when focused: `"Weather, column 3, row 1, 2 by 1"`. */
export function gridAreaLabel(label: string | undefined, area: GridArea): string {
  const place = `column ${area.col + 1}, row ${area.row + 1}`;
  const size = `${colSpanOf(area)} by ${rowSpanOf(area)}`;
  return [label, place, size].filter(Boolean).join(", ");
}
