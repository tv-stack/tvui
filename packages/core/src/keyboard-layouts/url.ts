import { actionKey, chars, layoutKey, type KeyboardKey, type KeyboardLayout } from "../keyboard";

const text = (t: string, width = 1.5): KeyboardKey => actionKey({ type: "text", text: t }, width);

/**
 * Letters for a web address: QWERTY with `/`, `.`, `:`, `-`, `.com`, `www.` and `https://`, and Go
 * (Done). No space bar: an address has none. Its id is `"url"`; its `?123` key opens the default
 * number page.
 */
export const urlLayout: KeyboardLayout = {
  id: "url",
  name: "Web address",
  rows: [
    chars("1234567890"),
    chars("qwertyuiop"),
    [...chars("asdfghjkl"), ...chars(":")],
    [actionKey({ type: "shift" }, 1.5), ...chars("zxcvbnm"), actionKey({ type: "backspace" }, 1.5)],
    [
      layoutKey("123", "?123", 1.5, "Numbers and symbols"),
      text("https://", 2),
      text("www.", 1.5),
      ...chars("/-."),
      text(".com"),
      actionKey({ type: "enter" }, 1.5, "Go", "Go"),
    ],
  ],
};
