import { actionKey, chars, type KeyboardLayout } from "../keyboard";

/**
 * A compact grid for a search box: a to z and 0 to 9 six to a row, then Space, Delete and Clear,
 * and a Search key (Done). Lower case only, as a search needs no capitals. Its id is `"search"`.
 */
export const searchLayout: KeyboardLayout = {
  id: "search",
  name: "Search",
  rows: [
    chars("abcdef"),
    chars("ghijkl"),
    chars("mnopqr"),
    chars("stuvwx"),
    chars("yz1234"),
    chars("567890"),
    [actionKey({ type: "space" }, 2), actionKey({ type: "backspace" }, 2), actionKey({ type: "clear" }, 2)],
    [actionKey({ type: "left" }), actionKey({ type: "enter" }, 4, "Search", "Search"), actionKey({ type: "right" })],
  ],
};
