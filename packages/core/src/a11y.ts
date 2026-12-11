/** How a two-state control names its states when it is announced. */
export type StateWords = "on-off" | "checked" | "selected";

/**
 * The text an announcer reads for a two-state control: `"Autoplay, on"`, `"Remember me, not checked"`.
 * Returns `undefined` when there is no label, so nothing is announced.
 */
export function stateLabel(label: string | undefined, pressed: boolean, words: StateWords = "on-off"): string | undefined {
  if (label === undefined) return undefined;
  const state =
    words === "checked" ? (pressed ? "checked" : "not checked") : words === "selected" ? (pressed ? "selected" : "not selected") : pressed ? "on" : "off";
  return `${label}, ${state}`;
}

export interface InputLabelState {
  value: string;
  placeholder?: string;
  /** The value is hidden: its length is read instead, never its characters. */
  masked?: boolean;
  multiline?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  /** Read after the value, e.g. a validation message. */
  message?: string;
}

/**
 * The text an announcer reads for a text field when it takes focus: its label, its kind, then its
 * value (or the placeholder when empty), e.g. `"Email, text field, ada@example.com"` or
 * `"Password, password field, 8 characters"`. A hidden value is never read out.
 */
export function inputLabel(label: string | undefined, state: InputLabelState): string {
  const kind = state.masked ? "password field" : state.multiline ? "text area" : "text field";
  const parts = [label, kind];
  if (state.readOnly) parts.push("read only");
  if (state.value) {
    const count = [...state.value].length;
    parts.push(state.masked ? `${count} ${count === 1 ? "character" : "characters"}` : state.value);
  } else if (state.placeholder) parts.push(state.placeholder);
  else parts.push("empty");
  if (state.invalid) parts.push("invalid");
  if (state.message) parts.push(state.message);
  return parts.filter((p) => p !== undefined && p !== "").join(", ");
}
