import { actionKey, chars, type KeyboardLayout } from "../keyboard";

const BACKSPACE = actionKey({ type: "backspace" });
const DONE = actionKey({ type: "enter" });

/** A number pad: 1 to 9, then Delete, 0 and Done; Left and Right under them. Its id is `"numeric"`. */
export const numericLayout: KeyboardLayout = {
  id: "numeric",
  name: "Number pad",
  rows: [chars("123"), chars("456"), chars("789"), [BACKSPACE, ...chars("0"), DONE], [actionKey({ type: "left" }), ...chars("."), actionKey({ type: "right" })]],
};

/**
 * A PIN pad: 1 to 9, then Clear, 0 and Delete, and a wide Done under them. No caret keys: a PIN is
 * typed in order. Its id is `"pin"`.
 */
export const pinLayout: KeyboardLayout = {
  id: "pin",
  name: "PIN pad",
  rows: [chars("123"), chars("456"), chars("789"), [actionKey({ type: "clear" }), ...chars("0"), BACKSPACE], [actionKey({ type: "enter" }, 3)]],
};

/** A phone pad: 1 to 9, `*`, 0 and `#`, then `+`, Delete and Call (Done). Its id is `"phone"`. */
export const phoneLayout: KeyboardLayout = {
  id: "phone",
  name: "Phone pad",
  rows: [chars("123"), chars("456"), chars("789"), chars("*0#"), [...chars("+"), BACKSPACE, actionKey({ type: "enter" }, 1, "Call", "Call")]],
};
