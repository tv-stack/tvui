// Formats that shape a field's value as it is typed: a pattern ("(999) 999-9999") or a number with
// grouping and a fixed count of decimals. Pure functions over strings and carets.
import { caret, selectionRange, type TextEditState } from "./text";

/**
 * A number as it is typed: digits grouped by `separator`, at most `decimals` digits after the
 * `decimal` mark, and a leading minus when `negative` is on.
 */
export interface NumberFormat {
  type: "number";
  /** Groups the whole part by thousands. Default `","`; `""` for none. */
  separator?: string;
  /** The decimal mark. Default `"."`. */
  decimal?: string;
  /** Digits allowed after the decimal mark; 0 for whole numbers. Default 0. */
  decimals?: number;
  /** Allows a leading minus. Default `false`. */
  negative?: boolean;
}

/**
 * A pattern string or a {@link NumberFormat}. In a pattern, `9` takes a digit, `A` a letter and
 * `*` a letter or a digit; `\` makes the next character literal; any other character is a literal
 * the field types for you, e.g. `"(999) 999-9999"` or `"AAA-999"`.
 */
export type TextFormat = string | NumberFormat;

interface Slot {
  literal?: string;
  accepts?: (ch: string) => boolean;
}

const DIGIT = (ch: string) => /\p{Nd}/u.test(ch);
const LETTER = (ch: string) => /\p{L}/u.test(ch);
const ALNUM = (ch: string) => DIGIT(ch) || LETTER(ch);

function parsePattern(pattern: string): Slot[] {
  const slots: Slot[] = [];
  for (let i = 0; i < pattern.length; i++) {
    const ch = pattern[i]!;
    if (ch === "\\" && i + 1 < pattern.length) slots.push({ literal: pattern[++i]! });
    else if (ch === "9") slots.push({ accepts: DIGIT });
    else if (ch === "A") slots.push({ accepts: LETTER });
    else if (ch === "*") slots.push({ accepts: ALNUM });
    else slots.push({ literal: ch });
  }
  return slots;
}

/** The characters of `value` a pattern keeps: those a slot of it could take. */
const significant = (value: string) => [...value].filter(ALNUM);

/**
 * `input` laid into `pattern`: each letter or digit fills the next slot that takes it (others are
 * dropped), and the literals between slots are typed in front of the next filled slot. Returns the
 * value and how many of the kept characters are before `count` of the input's own.
 */
function fillPattern(pattern: string, chars: string[], count = chars.length): { value: string; caretAt: number } {
  const slots = parsePattern(pattern);
  let value = "";
  let used = 0; // characters of `chars` consumed (kept or dropped)
  let caretAt = 0;
  let pending = "";
  for (const slot of slots) {
    if (slot.literal !== undefined) {
      pending += slot.literal;
      continue;
    }
    // Skip characters this slot cannot take.
    while (used < chars.length && !slot.accepts!(chars[used]!)) used++;
    if (used >= chars.length) break;
    value += pending + chars[used]!;
    pending = "";
    used++;
    if (used <= count) caretAt = value.length;
  }
  return { value, caretAt };
}

function numberParts(format: NumberFormat) {
  return { separator: format.separator ?? ",", decimal: format.decimal ?? ".", decimals: format.decimals ?? 0, negative: !!format.negative };
}

/** The canonical number in `value`: an optional `-`, digits, and `.` with the decimals, no grouping. */
function parseNumber(value: string, format: NumberFormat): string {
  const { decimal, decimals, negative } = numberParts(format);
  let sign = "";
  let whole = "";
  let fraction = "";
  let inFraction = false;
  for (const ch of value) {
    if (ch === "-" && negative && !sign && !whole && !inFraction) sign = "-";
    else if (DIGIT(ch)) {
      const digit = String(Number(ch)); // any decimal digit as 0-9
      if (inFraction) {
        if (fraction.length < decimals) fraction += digit;
      } else whole += digit;
    } else if (ch === decimal && decimals > 0 && !inFraction) inFraction = true;
  }
  // No leading zeros on the whole part, except one before the decimal mark.
  whole = whole.replace(/^0+(?=\d)/, "");
  return sign + (inFraction && !whole ? "0" : whole) + (inFraction ? "." + fraction : "");
}

function printNumber(canonical: string, format: NumberFormat): string {
  const { separator, decimal } = numberParts(format);
  const match = /^(-?)(\d*)(?:\.(\d*))?$/.exec(canonical);
  if (!match) return "";
  const [, sign, whole = "", fraction] = match;
  const grouped = separator ? whole.replace(/\B(?=(\d{3})+(?!\d))/g, separator) : whole;
  return sign + grouped + (fraction !== undefined ? decimal + fraction : "");
}

/** `value` in `format`: a pattern filled in, or a number grouped and cut to its decimals. */
export function formatText(value: string, format: TextFormat): string {
  if (typeof format === "string") return fillPattern(format, significant(value)).value;
  return printNumber(parseNumber(value, format), format);
}

/**
 * The value without what the format adds: a pattern's letters and digits alone (`"5551234567"`),
 * a number in canonical form (`"-1234.5"`), ready for `Number()`.
 */
export function unformatText(value: string, format: TextFormat): string {
  if (typeof format === "string") return significant(value).join("");
  return parseNumber(value, format);
}

/** How many of `format`'s meaningful characters (letters, digits, a minus, the decimal mark) are in `text`. */
function meaningful(text: string, format: TextFormat): number {
  if (typeof format === "string") return significant(text).length;
  const { decimal } = numberParts(format);
  let n = 0;
  for (const ch of text) if (DIGIT(ch) || ch === "-" || ch === decimal) n++;
  return n;
}

/** The index in `formatted` after its first `count` meaningful characters. */
function indexAfter(formatted: string, count: number, format: TextFormat): number {
  if (count <= 0) return 0;
  let n = 0;
  for (let i = 0; i < formatted.length; i++) {
    if (meaningful(formatted[i]!, format) > 0 && ++n === count) return i + 1;
  }
  return formatted.length;
}

/**
 * `next` (an edit of `previous`) put back in `format`, the caret kept after the same meaningful
 * characters it was after. A delete that took only characters the format adds (a `-` or `)` of a
 * pattern, a group separator) takes the meaningful character before them too, so Backspace never
 * gets stuck behind a literal.
 */
export function applyFormat(previous: TextEditState, next: TextEditState, format: TextFormat): TextEditState {
  let { value } = next;
  let at = next.selection.focus;
  const shorter = value.length < previous.value.length;
  if (shorter && unformatText(value, format) === unformatText(previous.value, format)) {
    // Only added characters went: delete the meaningful one before the caret as well.
    const [start] = selectionRange(next.selection);
    let i = start;
    while (i > 0 && meaningful(value[i - 1]!, format) === 0) i--;
    if (i > 0) {
      value = value.slice(0, i - 1) + value.slice(i);
      at = i - 1;
    }
  }
  if (typeof format === "string") {
    const count = meaningful(value.slice(0, at), format);
    const filled = fillPattern(format, significant(value), count);
    return { value: filled.value, selection: caret(count === 0 ? 0 : filled.caretAt) };
  }
  const formatted = formatText(value, format);
  // The caret goes after as many meaningful characters as the text before it has once formatted:
  // that drops a second decimal mark or extra decimals, and counts the 0 a bare "." gets.
  const count = Math.min(meaningful(formatText(value.slice(0, at), format), format), meaningful(formatted, format));
  return { value: formatted, selection: caret(indexAfter(formatted, count, format)) };
}

/** The keyboard a format wants on a TV: digits for a number or an all-digit pattern. */
export function formatInputMode(format: TextFormat | undefined): "numeric" | "decimal" | "text" {
  if (format === undefined) return "text";
  if (typeof format !== "string") return (format.decimals ?? 0) > 0 ? "decimal" : "numeric";
  return parsePattern(format).every((s) => s.literal !== undefined || s.accepts === DIGIT) ? "numeric" : "text";
}
