import type { Color } from "./tokens";

/** True for an 8-digit `#rrggbbaa` string, the one form a {@link Color} takes. */
export function isColor(value: unknown): value is Color {
  return typeof value === "string" && /^#[0-9a-fA-F]{8}$/.test(value);
}

/** `"#rrggbbaa"` as the number `0xrrggbbaa`, the form WebGL renderers take. */
export function colorToNumber(color: Color): number {
  if (!isColor(color)) throw new Error(`colorToNumber: "${color}" is not an 8-digit #rrggbbaa color`);
  return parseInt(color.slice(1), 16);
}

/** `0xrrggbbaa` (or a `#rrggbbaa` string, returned as is) as a lowercase {@link Color}. */
export function numberToColor(value: number | Color): Color {
  if (typeof value === "string") return value.toLowerCase() as Color;
  return `#${(value >>> 0).toString(16).padStart(8, "0")}`;
}

/** The color's channels as `[r, g, b, a]`, each from 0 to 1, the form a GPU shader takes. */
export function colorToRgba(color: Color): [number, number, number, number] {
  const n = colorToNumber(color);
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].map((c) => c / 255) as [number, number, number, number];
}

/**
 * `color` with its alpha set to `alpha` (0 to 1), e.g. a selection highlight from the ring color.
 * Takes the number form too (a build may have turned color literals into `0xrrggbbaa`) and returns
 * the form it was given.
 */
export function withAlpha<C extends Color | number>(color: C, alpha: number): C {
  const a = Math.round(Math.max(0, Math.min(1, alpha)) * 255);
  if (typeof color === "number") return ((((color >>> 8) << 8) | a) >>> 0) as C;
  return `${(color as string).slice(0, 7)}${a.toString(16).padStart(2, "0")}` as C;
}
