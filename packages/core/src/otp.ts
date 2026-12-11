// A one-time code typed into a row of cells: which characters it takes, filling and deleting with
// the cell that has the caret, groups of cells, and what it announces.
import { normalizeDigits } from "./number";

/** What a cell takes: digits, or letters and digits. */
export type OtpMode = "numeric" | "alphanumeric";

/** Whether a cell takes `ch`. */
export function otpAccepts(ch: string, mode: OtpMode = "numeric"): boolean {
  return mode === "numeric" ? /^[0-9]$/.test(ch) : /^[0-9A-Za-z]$/.test(ch);
}

/** The characters of `text` a code takes, digits from any script as 0-9, letters upper-cased. */
export function otpChars(text: string, mode: OtpMode = "numeric"): string[] {
  return [...normalizeDigits(text)].map((c) => (mode === "alphanumeric" ? c.toUpperCase() : c)).filter((c) => otpAccepts(c, mode));
}

/** A code and the cell that has the caret. */
export interface OtpState {
  code: string;
  /** From 0 to `length - 1`, and never past the first empty cell. */
  at: number;
}

/**
 * `text` typed (or pasted) at the caret: each character it takes replaces the cell's, and the
 * caret moves on, staying on the last cell once the code is full.
 */
export function otpInsert(state: OtpState, text: string, length: number, mode: OtpMode = "numeric"): OtpState {
  const chars = otpChars(text, mode);
  if (!chars.length) return state;
  const cells = [...state.code];
  let at = Math.min(state.at, cells.length);
  for (const c of chars) {
    if (at >= length) break;
    cells[at++] = c;
  }
  const code = cells.join("").slice(0, length);
  return { code, at: Math.min(at, length - 1, code.length) };
}

/**
 * Backspace: a filled cell at the caret is cleared (the cells after it move up); an empty one
 * clears the cell before it and the caret goes back.
 */
export function otpBackspace(state: OtpState): OtpState {
  const { code, at } = state;
  if (at < code.length) return { code: code.slice(0, at) + code.slice(at + 1), at };
  if (at === 0) return state;
  return { code: code.slice(0, at - 1) + code.slice(at), at: at - 1 };
}

/** Delete: the cell at the caret is cleared, the cells after it move up. */
export function otpDelete(state: OtpState): OtpState {
  const { code, at } = state;
  return at < code.length ? { code: code.slice(0, at) + code.slice(at + 1), at } : state;
}

/** The caret moved by `by` cells, kept between the first cell and the first empty one. */
export function otpMove(state: OtpState, by: number, length: number): OtpState {
  return {
    ...state,
    at: Math.max(0, Math.min(state.at + by, state.code.length, length - 1)),
  };
}

/** The sizes of the groups `length` cells are shown in: `3` → `[3, 3]` for 6, or the sizes given. */
export function otpGroups(length: number, groups?: number | readonly number[]): number[] {
  if (typeof groups === "object") return groups.slice();
  const size = typeof groups === "number" && groups > 0 ? groups : length;
  const out: number[] = [];
  for (let left = length; left > 0; left -= size) out.push(Math.min(size, left));
  return out;
}

/** What the field announces: `"Code, 4 of 6 entered, 1 2 3 4"`; a masked code is not read out. */
export function otpLabel(options: { label?: string; code: string; length: number; masked?: boolean; disabled?: boolean }): string {
  const { code, length } = options;
  const parts = [options.label, "one-time code", code.length ? `${code.length} of ${length} entered` : `${length} characters`];
  if (code.length && !options.masked) parts.push([...code].join(" "));
  if (options.disabled) parts.push("dimmed");
  return parts.filter(Boolean).join(", ");
}
