import { actionKey, chars, layoutKey, type KeyboardKey, type KeyboardLayout } from "../keyboard";

const text = (t: string, width = 2): KeyboardKey => actionKey({ type: "text", text: t }, width);

/**
 * Letters for an email address: QWERTY with `@`, `.`, `_`, `-` and `.com` within reach, and a row of
 * common domains (`@gmail.com`, `@yahoo.com`, `@outlook.com`, `@icloud.com`). Its id is `"email"`;
 * its `?123` key opens the default number page.
 */
export const emailLayout: KeyboardLayout = {
  id: "email",
  name: "Email",
  rows: [
    chars("1234567890"),
    chars("qwertyuiop"),
    [...chars("asdfghjkl"), ...chars("@")],
    [actionKey({ type: "shift" }, 1.5), ...chars("zxcvbnm"), actionKey({ type: "backspace" }, 1.5)],
    [text("@gmail.com", 2.5), text("@yahoo.com", 2.5), text("@outlook.com", 2.5), text("@icloud.com", 2.5)],
    [
      layoutKey("123", "?123", 1.5, "Numbers and symbols"),
      ...chars("_-"),
      actionKey({ type: "left" }),
      actionKey({ type: "right" }),
      ...chars("."),
      text(".com", 1.5),
      actionKey({ type: "enter" }, 2),
    ],
  ],
};
