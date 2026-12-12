import type { Color } from "./tokens";

/**
 * The initials an avatar shows for a name: the first letters of its first and last words, upper-cased
 * (`"Ada Lovelace"` → `"AL"`, `"Grace"` → `"G"`, `"  "` → `""`). Letters outside Latin, such as Thai
 * or Chinese, count as letters. `max` caps how many (default 2).
 */
export function initials(name: string, max = 2): string {
  const words = name
    .trim()
    .split(/\s+/)
    .map((w) => w.replace(/^[^\p{L}\p{N}]+/u, ""))
    .filter(Boolean);
  if (words.length === 0 || max <= 0) return "";
  const picked = words.length <= max ? words : max === 1 ? [words[0]!] : [...words.slice(0, max - 1), words[words.length - 1]!];
  return picked
    .map((w) => [...w][0]!)
    .join("")
    .toLocaleUpperCase();
}

/** A stable hash of a string: the same name always lands on the same hue. */
function hash(text: string): number {
  let h = 2166136261;
  for (const ch of text) {
    h ^= ch.codePointAt(0)!;
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

/** The number of hues on the avatar color ring. */
export const AVATAR_HUES = 12;

/**
 * The avatar palette: one row per hue, evenly spaced around the OkLCH ring (15°, 45°, … 345°), each
 * with a dark-theme fill (L 0.42, C 0.11) and its initials (L 0.97, C 0.03), then a light-theme fill
 * (L 0.88, C 0.07) and its initials (L 0.33, C 0.09). Written out as `#rrggbbaa` literals, like a
 * theme's colors, so a build that turns color literals into a renderer's numbers turns these too.
 */
const PALETTE: readonly (readonly [Color, Color, Color, Color])[] = [
  ["#7e2e39ff", "#ffedefff", "#ffc5c9ff", "#5b1d26ff"],
  ["#7c350eff", "#ffefe5ff", "#ffcab2ff", "#592204ff"],
  ["#6f4200ff", "#fff3dfff", "#f3d2a4ff", "#4f2c00ff"],
  ["#574f00ff", "#f8f7e0ff", "#dedba5ff", "#3d3700ff"],
  ["#305a12ff", "#edfae6ff", "#c4e2b4ff", "#1f3f06ff"],
  ["#005f3eff", "#e4fcf0ff", "#ace7ccff", "#004329ff"],
  ["#005e60ff", "#dffcfbff", "#a0e7e6ff", "#004244ff"],
  ["#00587aff", "#e1faffff", "#a6e2fbff", "#003d58ff"],
  ["#1d4d87ff", "#e8f7ffff", "#b9daffff", "#0f3562ff"],
  ["#484286ff", "#f2f3ffff", "#d2d2ffff", "#322c61ff"],
  ["#633876ff", "#fdefffff", "#e9caf8ff", "#462555ff"],
  ["#75305bff", "#ffeefaff", "#fac6e2ff", "#541f40ff"],
];

export interface AvatarColors {
  /** The circle's fill. */
  background: Color;
  /** The initials' color. */
  foreground: Color;
}

/**
 * The colors of an avatar that shows initials, from its name: one of {@link AVATAR_HUES} hues evenly
 * spaced around the OkLCH ring, all at one lightness and chroma, so every avatar has the same visual
 * weight and its initials keep a contrast above 4.5:1. `dark` picks the variant for a dark theme
 * (a deeper fill, light initials). The same name always gets the same colors.
 */
export function avatarColors(name: string, dark = true): AvatarColors {
  const [darkFill, darkText, lightFill, lightText] = PALETTE[hash(name.trim().toLocaleLowerCase()) % AVATAR_HUES]!;
  return dark ? { background: darkFill, foreground: darkText } : { background: lightFill, foreground: lightText };
}

/** What an avatar group shows: how many avatars, and how many more there are (`+n`). */
export function avatarGroupCount(total: number, limit?: number): { shown: number; more: number } {
  const shown = limit === undefined || limit < 0 ? total : Math.min(total, Math.floor(limit));
  return { shown, more: total - shown };
}

/**
 * What an announcer reads for a group of people: `"Ada, Grace and Alan"`, or with a `limit`,
 * `"Ada, Grace and 3 more"`. Empty names are skipped.
 */
export function avatarGroupLabel(names: readonly (string | undefined)[], limit?: number): string {
  const { shown } = avatarGroupCount(names.length, limit);
  const listed = names.slice(0, shown).filter((n): n is string => !!n && !!n.trim());
  const extra = names.length - listed.length;
  const parts = extra > 0 ? [...listed, `${extra} ${listed.length ? "more" : extra === 1 ? "person" : "people"}`] : listed;
  if (parts.length <= 1) return parts.join("");
  return `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}
