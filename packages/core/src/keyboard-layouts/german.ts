import { actionKey, bottomRow, chars, layoutKey, type KeyboardLayout } from "../keyboard";

/** German: QWERTZ with ä ö ü and ß. Its id is `"abc"` and its locale `"de"`. */
export const germanLayout: KeyboardLayout = {
  id: "abc",
  name: "Deutsch",
  locale: "de",
  rows: [
    chars("1234567890ß"),
    chars("qwertzuiopü"),
    [actionKey({ type: "caps" }, 1), ...chars("asdfghjklöä")],
    [actionKey({ type: "shift" }, 1.5), ...chars("yxcvbnm"), actionKey({ type: "backspace" }, 1.5)],
    bottomRow(layoutKey("123", "?123", 1.5, "Numbers and symbols")),
  ],
};
