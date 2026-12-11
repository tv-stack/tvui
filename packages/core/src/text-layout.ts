// Where a field's characters sit: lines, caret positions, the character under a point, and how far
// to scroll to keep the caret in view. Widths come from a measure function the caller supplies
// (an adapter's text measurement), so this stays free of any renderer.
import { boundaries } from "./text";

/** Width of a run of text in the field's font, in pixels. */
export type MeasureText = (text: string) => number;

/** One drawn line: `value.slice(start, end)`. A line ends before its `\n`, or where it wraps. */
export interface TextLine {
  start: number;
  end: number;
  text: string;
}

/**
 * `value` in lines: one per `\n`, and with `width` set each of those wrapped at spaces to fit it
 * (a word longer than the width is cut between characters). Spaces at a wrap stay at the end of the
 * line before it. Always at least one line.
 */
export function wrapLines(value: string, measure: MeasureText, width?: number): TextLine[] {
  const lines: TextLine[] = [];
  let start = 0;
  for (const paragraph of value.split("\n")) {
    const end = start + paragraph.length;
    if (!width || width <= 0 || measure(paragraph) <= width) lines.push({ start, end, text: paragraph });
    else wrapParagraph(value, start, end, measure, width, lines);
    start = end + 1;
  }
  return lines;
}

function wrapParagraph(value: string, start: number, end: number, measure: MeasureText, width: number, out: TextLine[]): void {
  let lineStart = start;
  while (lineStart < end) {
    const rest = value.slice(lineStart, end);
    if (measure(rest) <= width) {
      out.push({ start: lineStart, end, text: rest });
      return;
    }
    // The longest run of whole characters from lineStart that fits.
    const stops = boundaries(rest);
    let fit = 1;
    let lo = 1;
    let hi = stops.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (measure(rest.slice(0, stops[mid])) <= width) {
        fit = mid;
        lo = mid + 1;
      } else hi = mid - 1;
    }
    let cut = stops[fit]!;
    // Back up to the last space inside the fitting run, keeping the spaces on this line.
    const space = rest.slice(0, cut + 1).search(/\s(?=\S*$)/);
    if (space > 0) {
      cut = space + 1;
      while (cut < rest.length && /\s/.test(rest[cut]!)) cut++;
    }
    out.push({ start: lineStart, end: lineStart + cut, text: rest.slice(0, cut) });
    lineStart += cut;
  }
}

/** The line the caret at `index` is on: a caret at a wrap belongs to the line after it. */
export function lineOf(lines: readonly TextLine[], index: number): number {
  for (let i = lines.length - 1; i >= 0; i--) if (lines[i]!.start <= index) return i;
  return 0;
}

/** The x of the caret at `index` on its line. */
export function caretX(line: TextLine, index: number, measure: MeasureText): number {
  return measure(line.text.slice(0, Math.max(0, index - line.start)));
}

/** The character boundary of `line` nearest to `x` (a value index), for a click or a move between lines. */
export function indexAtX(line: TextLine, x: number, measure: MeasureText): number {
  const stops = boundaries(line.text);
  // A wrapped line's trailing spaces count as its end, before the next line's first character.
  let best = 0;
  let bestDistance = Infinity;
  for (const stop of stops) {
    const distance = Math.abs(measure(line.text.slice(0, stop)) - x);
    if (distance < bestDistance) {
      best = stop;
      bestDistance = distance;
    }
  }
  return line.start + best;
}

/**
 * The scroll offset that keeps a span from `from` to `to` (the caret, or the selection's focus) in
 * a view of `size`, moving as little as possible from `scroll`, with `margin` of room around it
 * when the content allows. Never past the content's ends.
 */
export function scrollIntoView(scroll: number, from: number, to: number, size: number, content: number, margin = 0): number {
  if (size <= 0) return 0;
  let next = scroll;
  if (to + margin > next + size) next = to + margin - size;
  if (from - margin < next) next = from - margin;
  return Math.max(0, Math.min(next, Math.max(0, content - size)));
}
