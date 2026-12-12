import { arrowUpFromLine, deleteLeft, space } from "../icons";
import { actionKey, chars, layoutKey, type KeyboardLayout } from "../keyboard";

/**
 * A uniform grid of 12 columns: a to l, m to x, then y, z and 0 to 9, all keys the same width. The
 * last row holds a `#$%` key to the symbols (2 wide), Shift (an up arrow), `@`, `.`, Space (a space
 * bar icon, 3 wide), Clear (2 wide) and Delete (a delete-left icon, 2 wide). It has no Done key: Back
 * leaves the keyboard. Its id is `"abc"`, so the symbols' ABC key comes back to it.
 */
export const alphanumericGridLayout: KeyboardLayout = {
  id: "abc",
  name: "Letters and numbers",
  rows: [
    chars("abcdefghijkl"),
    chars("mnopqrstuvwx"),
    chars("yz0123456789"),
    [
      layoutKey("123", "#$%", 2, "Symbols"),
      { ...actionKey({ type: "shift" }), icon: arrowUpFromLine },
      ...chars("@."),
      { ...actionKey({ type: "space" }, 3), icon: space },
      actionKey({ type: "clear" }, 2),
      { ...actionKey({ type: "backspace" }, 2), icon: deleteLeft },
    ],
  ],
};
