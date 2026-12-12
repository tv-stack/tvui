import { actionKey, bottomRow, chars, layoutKey, type KeyboardLayout } from "../keyboard";

/**
 * The letters in alphabetical order, seven to a row, as many TV keyboards lay them out, with
 * Shift, Caps lock and Delete. Its id is `"abc"`, so it works with the default number pages.
 */
export const alphabetLayout: KeyboardLayout = {
  id: "abc",
  name: "Letters",
  rows: [
    chars("1234567890"),
    chars("abcdefg"),
    chars("hijklmn"),
    chars("opqrstu"),
    [actionKey({ type: "shift" }, 1.5), ...chars("vwxyz"), actionKey({ type: "backspace" }, 1.5)],
    [actionKey({ type: "caps" }, 1.5), ...bottomRow(layoutKey("123", "?123", 1.5, "Numbers and symbols"))],
  ],
};
