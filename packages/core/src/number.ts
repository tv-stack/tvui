// A number field's text: other scripts' digits read as 0-9, what may be typed, parsing, printing,
// and stepping with a browser number field's rules.
import { clamp, decimals, roundTo } from "./range";

/** How a number is written. */
export interface NumberTextOptions {
  /** The decimal mark. Default `"."`. */
  decimal?: string;
  /** Groups the whole part by thousands when printed. Default `""`: none. */
  separator?: string;
  /** Digits after the decimal mark; 0 for whole numbers. Default: as many as typed. */
  decimals?: number;
  /** Allows a minus. Default `true`. */
  negative?: boolean;
}

// The zero of each run of decimal digits a TV's keyboards and input methods give: Arabic-Indic,
// Persian, N'Ko, Devanagari and the other Indic scripts, Thai, Lao, Tibetan, Myanmar, Khmer,
// Mongolian, and full-width.
const ZEROS = [
  0x660, 0x6f0, 0x7c0, 0x966, 0x9e6, 0xa66, 0xae6, 0xb66, 0xbe6, 0xc66, 0xce6, 0xd66, 0xde6, 0xe50, 0xed0, 0xf20, 0x1040, 0x1090, 0x17e0, 0x1810, 0xff10,
];

/**
 * `text` with every decimal digit as `0`-`9` (`"１２３"`, `"١٢٣"` → `"123"`), and the full-width and
 * typographic minus, full stop and comma as ASCII.
 */
export function normalizeDigits(text: string): string {
  return text
    .replace(/[−﹣－]/g, "-")
    .replace(/．/g, ".")
    .replace(/，/g, ",")
    .replace(/\p{Nd}/gu, (ch) => {
      const cp = ch.codePointAt(0)!;
      if (cp < 0x80) return ch;
      const zero = ZEROS.find((z) => cp >= z && cp < z + 10);
      return zero === undefined ? ch.normalize("NFKC") : String(cp - zero);
    });
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Whether `text` can be on its way to a number: a minus, digits, one decimal mark, at most `decimals` decimals. */
export function isNumberDraft(text: string, options: NumberTextOptions = {}): boolean {
  const decimal = escape(options.decimal ?? ".");
  const places = options.decimals;
  const fraction = places === 0 ? "" : `(${decimal}\\d${places === undefined ? "*" : `{0,${places}}`})?`;
  return new RegExp(`^${options.negative === false ? "" : "-?"}\\d*${fraction}$`).test(text);
}

/** The number in `text` (grouping ignored), or `null` for none: `""`, `"-"` and `"."` are none. */
export function parseNumberText(text: string, options: NumberTextOptions = {}): number | null {
  const decimal = options.decimal ?? ".";
  let clean = normalizeDigits(text);
  if (options.separator) clean = clean.split(options.separator).join("");
  clean = clean.replace(/\s/g, "");
  if (decimal !== ".") clean = clean.split(decimal).join(".");
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(clean)) return null;
  const n = Number(clean);
  return Number.isFinite(n) ? n : null;
}

/** `value` written out: rounded to `decimals`, the whole part grouped by `separator`. `""` for `null`. */
export function formatNumberText(value: number | null, options: NumberTextOptions = {}): string {
  if (value === null || !Number.isFinite(value)) return "";
  const places = options.decimals;
  const fixed = places === undefined ? String(roundTo(value, 12)) : value.toFixed(Math.max(0, Math.min(places, 20)));
  const [whole = "", fraction] = fixed.replace(/^-/, "").split(".");
  const sign = value < 0 && /[1-9]/.test(fixed) ? "-" : "";
  const grouped = options.separator ? whole.replace(/\B(?=(\d{3})+(?!\d))/g, options.separator) : whole;
  return sign + grouped + (fraction !== undefined ? (options.decimal ?? ".") + fraction : "");
}

/** A number field's range: either end may be open. */
export interface NumberFieldRange {
  min?: number;
  max?: number;
  /** Distance between values, counted from `min` (from 0 without one). Default 1. */
  step?: number;
}

/** `value` kept in the range: a value past an end becomes that end. */
export function clampNumber(value: number, range: NumberFieldRange): number {
  return clamp(value, range.min ?? -Infinity, range.max ?? Infinity);
}

/**
 * The value `steps` steps away from `value`, as a browser's number field steps: from `min` (or 0)
 * on a grid of `step`, a value off the grid moving to the grid first, and kept in the range. From
 * no value at all, it is 0 kept in the range.
 */
export function stepNumber(value: number | null, steps: number, range: NumberFieldRange): number {
  const min = range.min ?? -Infinity;
  const max = range.max ?? Infinity;
  if (value === null || !Number.isFinite(value)) return clamp(0, min, max);
  const step = range.step && range.step > 0 ? range.step : 1;
  const base = Number.isFinite(min) ? min : 0;
  const places = Math.max(decimals(step), decimals(base));
  const index = (value - base) / step;
  const onGrid = Math.abs(index - Math.round(index)) < 1e-9;
  const from = onGrid ? Math.round(index) : steps > 0 ? Math.floor(index) : Math.ceil(index);
  return clamp(roundTo(base + (from + steps) * step, places), min, max);
}
