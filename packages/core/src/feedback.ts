// What an announcer reads for messages that need attention (an alert) or that explain why there is
// nothing to show (an empty state), and the keys that dismiss them. Plain strings: no renderer.

/** How serious an alert is. `default` is neutral. */
export type AlertVariant = "default" | "info" | "success" | "warning" | "error";

const VARIANT_WORDS: Record<AlertVariant, string | undefined> = {
  default: undefined,
  info: "Info",
  success: "Success",
  warning: "Warning",
  error: "Error",
};

/**
 * The text an announcer reads when an alert appears: the variant's word, then the title and the
 * message, e.g. `"Warning: Storage almost full. Free up space to keep recording."`. Empty parts are
 * left out; the variant's word is left out when the title already starts with it.
 */
export function alertLabel(variant: AlertVariant, title?: string, message?: string): string {
  const word = VARIANT_WORDS[variant];
  const head = title?.trim() ?? "";
  const body = message?.trim() ?? "";
  const sentence = (s: string) => (s && !/[.!?…:]$/.test(s) ? `${s}.` : s);
  const text = [sentence(head), sentence(body)].filter(Boolean).join(" ");
  if (!word || head.toLowerCase().startsWith(word.toLowerCase())) return text;
  return text ? `${word}: ${text}` : word;
}

/** The text an announcer reads for an empty state: its title, then its description. */
export function emptyLabel(title?: string, description?: string): string {
  return [title?.trim(), description?.trim()].filter(Boolean).join(". ");
}

/** Whether `key` (a host key name) dismisses what has focus: a remote's Back, or Escape. */
export function isDismissKey(key: string): boolean {
  return key === "Back" || key === "Escape";
}

/**
 * Time left on a countdown that pauses (an alert that closes by itself, paused while the user is on
 * it): `remaining` milliseconds when it last started at `startedAt`, as of `now`. Never below 0.
 */
export function timeLeft(remaining: number, startedAt: number, now: number): number {
  return Math.max(0, remaining - Math.max(0, now - startedAt));
}
