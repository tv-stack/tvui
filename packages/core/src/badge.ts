/**
 * The text of a count badge: `""` (no badge) for 0 or less, the count up to `max`, then `"<max>+"`
 * (`badgeText(120)` → `"99+"`). `max` defaults to 99.
 */
export function badgeText(count: number, max = 99): string {
  if (!(count > 0)) return "";
  const n = Math.floor(count);
  return n > max ? `${max}+` : String(n);
}

/**
 * What an announcer reads for a count: `"3 new"`, `"more than 99 new"`, or `""` for none. `noun` is
 * the word after the number (default `"new"`): `"unread"`, `"notifications"`.
 */
export function badgeLabel(count: number, max = 99, noun = "new"): string {
  if (!(count > 0)) return "";
  const n = Math.floor(count);
  return n > max ? `more than ${max} ${noun}` : `${n} ${noun}`;
}
