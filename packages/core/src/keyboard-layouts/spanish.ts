import { actionKey, bottomRow, chars, layoutKey, type KeyboardLayout } from "../keyboard";

/**
 * Spanish: QWERTY with ñ, the accent keys ´ (á é í ó ú) and ¨ (ü), which mark the letter before
 * the caret (press again to take it off), and ¿ ¡. Its id is `"abc"` and its locale `"es"`. It
 * shows how a Latin locale is added: a layout with its letters and marks, nothing else.
 */
export const spanishLayout: KeyboardLayout = {
  id: "abc",
  name: "Español",
  locale: "es",
  rows: [
    chars("1234567890"),
    chars("qwertyuiop"),
    [actionKey({ type: "caps" }, 1), ...chars("asdfghjklñ")],
    [actionKey({ type: "shift" }, 1.5), ...chars("zxcvbnm"), actionKey({ type: "backspace" }, 1.5)],
    [actionKey({ type: "mark", mark: "\u0301" }, 1, "´", "Acute accent"), actionKey({ type: "mark", mark: "\u0308" }, 1, "¨", "Diaeresis"), ...chars("¿¡")],
    bottomRow(layoutKey("123", "?123", 1.5, "Numbers and symbols")),
  ],
};
