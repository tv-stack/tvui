/** How a two-state control names its states when it is announced. */
export type StateWords = "on-off" | "checked";

/**
 * The text an announcer reads for a two-state control: `"Autoplay, on"`, `"Remember me, not checked"`.
 * Returns `undefined` when there is no label, so nothing is announced.
 */
export function stateLabel(label: string | undefined, pressed: boolean, words: StateWords = "on-off"): string | undefined {
  if (label === undefined) return undefined;
  const state = words === "checked" ? (pressed ? "checked" : "not checked") : pressed ? "on" : "off";
  return `${label}, ${state}`;
}
