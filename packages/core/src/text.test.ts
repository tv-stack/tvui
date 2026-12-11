import { describe, expect, test } from "vitest";
import {
  applyFormat,
  caret,
  caretX,
  clampSelection,
  createHistory,
  editText,
  filterEdit,
  formatInputMode,
  formatText,
  indexAtX,
  inputLabel,
  lineOf,
  nextWordBoundary,
  previousWordBoundary,
  recordHistory,
  redoHistory,
  scrollIntoView,
  selectionRange,
  textKeyAction,
  textLength,
  undoHistory,
  unformatText,
  wordAt,
  withAlpha,
  wrapLines,
  type TextEditState,
} from ".";

test("withAlpha sets the alpha of a string or number color", () => {
  expect(withAlpha("#3b82f6ff", 0.4)).toBe("#3b82f666");
  expect(withAlpha(0x3b82f6ff, 0)).toBe(0x3b82f600);
  expect(withAlpha(0x3b82f6ff, 1)).toBe(0x3b82f6ff);
});

const at = (value: string, index = value.length): TextEditState => ({ value, selection: caret(index) });
const sel = (value: string, anchor: number, focus: number): TextEditState => ({ value, selection: { anchor, focus } });
// Ten pixels per character: easy to reason about.
const mono = (text: string) => [...text].length * 10;

describe("editText", () => {
  test("insert replaces the selection and puts the caret after the text", () => {
    expect(editText(at("helo", 3), { type: "insert", text: "l" })).toEqual(at("hello", 4));
    expect(editText(sel("hello world", 6, 11), { type: "insert", text: "there" })).toEqual(at("hello there", 11));
  });

  test("deleteBackward and deleteForward by character, word and line", () => {
    expect(editText(at("hello"), { type: "deleteBackward", unit: "character" })).toEqual(at("hell"));
    expect(editText(at("hello", 0), { type: "deleteBackward", unit: "character" })).toEqual(at("hello", 0));
    expect(editText(at("hello world"), { type: "deleteBackward", unit: "word" })).toEqual(at("hello ", 6));
    expect(editText(at("hello world", 0), { type: "deleteForward", unit: "word" })).toEqual(at(" world", 0));
    expect(editText(at("one\ntwo three"), { type: "deleteBackward", unit: "line" })).toEqual(at("one\n", 4));
    // At a line's start, a line delete takes the line break.
    expect(editText(at("one\ntwo", 4), { type: "deleteBackward", unit: "line" })).toEqual(at("onetwo", 3));
  });

  test("a selection is deleted whole, whatever the unit", () => {
    expect(editText(sel("hello", 1, 4), { type: "deleteForward", unit: "word" })).toEqual(at("ho", 1));
  });

  test("characters are whole: emoji and combining marks are one step", () => {
    const value = "a👍🏽b";
    expect(editText(at(value, value.length - 1), { type: "deleteBackward", unit: "character" })).toEqual(at("ab", 1));
    expect(editText(at("éx", 0), { type: "move", direction: "forward", unit: "character" }).selection).toEqual(caret(2));
    expect(textLength("é👍🏽")).toBe(2);
  });

  test("move collapses a selection to its edge first; extend moves the focus only", () => {
    expect(editText(sel("hello", 1, 4), { type: "move", direction: "backward", unit: "character" }).selection).toEqual(caret(1));
    expect(editText(sel("hello", 1, 4), { type: "move", direction: "forward", unit: "character" }).selection).toEqual(caret(4));
    expect(editText(at("hello", 2), { type: "move", direction: "forward", unit: "character", extend: true }).selection).toEqual({ anchor: 2, focus: 3 });
    expect(editText(at("hello world", 0), { type: "move", direction: "forward", unit: "word" }).selection).toEqual(caret(5));
    expect(editText(at("ab\ncd", 4), { type: "move", direction: "backward", unit: "line" }).selection).toEqual(caret(3));
    expect(editText(at("ab\ncd", 4), { type: "moveTo", edge: "start", extend: true }).selection).toEqual({ anchor: 4, focus: 0 });
  });

  test("masked: word moves and deletes take the whole line", () => {
    expect(editText(at("secret pass"), { type: "deleteBackward", unit: "word" }, { masked: true })).toEqual(at("", 0));
    expect(editText(at("secret pass", 0), { type: "move", direction: "forward", unit: "word" }, { masked: true }).selection).toEqual(caret(11));
  });

  test("selectAll and select", () => {
    expect(editText(at("abc"), { type: "selectAll" }).selection).toEqual({ anchor: 0, focus: 3 });
    expect(editText(at("abc"), { type: "select", selection: { anchor: 9, focus: -1 } }).selection).toEqual({ anchor: 3, focus: 0 });
  });

  test("word helpers", () => {
    expect(previousWordBoundary("foo, bar", 8)).toBe(5);
    expect(previousWordBoundary("foo, bar", 5)).toBe(0);
    expect(nextWordBoundary("foo, bar", 3)).toBe(8);
    expect(wordAt("hello big world", 7)).toEqual([6, 9]);
    expect(wordAt("hello big world", 5)).toEqual([5, 6]);
    expect(wordAt("", 0)).toEqual([0, 0]);
  });

  test("selectionRange and clampSelection", () => {
    expect(selectionRange({ anchor: 5, focus: 2 })).toEqual([2, 5]);
    expect(clampSelection("a👍", { anchor: 2, focus: 10 })).toEqual({ anchor: 1, focus: 3 });
  });
});

describe("textKeyAction", () => {
  test("printable characters insert; control keys do not", () => {
    expect(textKeyAction({ key: "a" })).toEqual({ type: "insert", text: "a" });
    expect(textKeyAction({ key: "é" })).toEqual({ type: "insert", text: "é" });
    expect(textKeyAction({ key: " " })).toEqual({ type: "insert", text: " " });
    expect(textKeyAction({ key: "a", ctrl: true })).toEqual({ type: "selectAll" });
    expect(textKeyAction({ key: "q", meta: true })).toBeNull();
    expect(textKeyAction({ key: "@", ctrl: true, alt: true })).toEqual({ type: "insert", text: "@" });
    expect(textKeyAction({ key: "Tab" })).toBeNull();
    expect(textKeyAction({ key: "F1" })).toBeNull();
  });

  test("navigation, deletion and editing keys", () => {
    expect(textKeyAction({ key: "ArrowLeft", shift: true })).toEqual({ type: "move", direction: "backward", unit: "character", extend: true });
    expect(textKeyAction({ key: "ArrowRight", alt: true })).toEqual({ type: "move", direction: "forward", unit: "word", extend: false });
    expect(textKeyAction({ key: "ArrowLeft", meta: true })).toEqual({ type: "move", direction: "backward", unit: "line", extend: false });
    expect(textKeyAction({ key: "Home" })).toEqual({ type: "move", direction: "backward", unit: "line", extend: false });
    expect(textKeyAction({ key: "End", ctrl: true, shift: true })).toEqual({ type: "moveTo", edge: "end", extend: true });
    expect(textKeyAction({ key: "ArrowUp" })).toEqual({ type: "lineUp", extend: false });
    expect(textKeyAction({ key: "Backspace", ctrl: true })).toEqual({ type: "deleteBackward", unit: "word" });
    expect(textKeyAction({ key: "Delete" })).toEqual({ type: "deleteForward", unit: "character" });
    expect(textKeyAction({ key: "z", ctrl: true })).toEqual({ type: "undo" });
    expect(textKeyAction({ key: "Z", meta: true, shift: true })).toEqual({ type: "redo" });
    expect(textKeyAction({ key: "v", meta: true })).toEqual({ type: "paste" });
  });

  test("Enter submits one line and breaks a multi-line one; Escape and Back cancel", () => {
    expect(textKeyAction({ key: "Enter" })).toEqual({ type: "submit" });
    expect(textKeyAction({ key: "Enter" }, { multiline: true })).toEqual({ type: "insert", text: "\n" });
    expect(textKeyAction({ key: "Enter", ctrl: true }, { multiline: true })).toEqual({ type: "submit" });
    expect(textKeyAction({ key: "Escape" })).toEqual({ type: "cancel" });
    expect(textKeyAction({ key: "Back" })).toEqual({ type: "cancel" });
  });
});

describe("filterEdit", () => {
  test("maxLength cuts inserted text to the room left, and lets deletes through", () => {
    expect(filterEdit(at("abc"), at("abcdef"), { maxLength: 4 })).toEqual(at("abcd"));
    expect(filterEdit(at("abcd"), at("abcde"), { maxLength: 4 })).toEqual(at("abcd"));
    expect(filterEdit(at("abcdef"), at("abcde"), { maxLength: 4 })).toEqual(at("abcde"));
    // Pasting over a selection: the selection's room counts.
    expect(filterEdit(sel("abcd", 1, 3), at("aXYZd", 4), { maxLength: 4 })).toEqual(at("aXYd", 3));
  });

  test("pattern and allow refuse an edit that breaks them", () => {
    expect(filterEdit(at("12"), at("12a"), { pattern: /^\d*$/ })).toEqual(at("12"));
    expect(filterEdit(at("12"), at("123"), { pattern: /^\d*$/g })).toEqual(at("123"));
    expect(filterEdit(at("12"), at("123"), { pattern: /^\d*$/g })).toEqual(at("123"));
    const allow = (v: string) => v === "" || !Number.isNaN(Number(v));
    expect(filterEdit(at("1."), at("1.5"), { allow })).toEqual(at("1.5"));
    expect(filterEdit(at("1.5"), at("1.5."), { allow })).toEqual(at("1.5"));
  });

  test("singleLine turns pasted line breaks into spaces", () => {
    expect(filterEdit(at(""), at("a\nb"), { singleLine: true }).value).toBe("a b");
  });
});

describe("history", () => {
  test("a run of typing is one step; undo and redo walk it", () => {
    const h = createHistory();
    recordHistory(h, at(""), "insert", 0);
    recordHistory(h, at("a"), "insert", 100);
    recordHistory(h, at("ab"), "delete", 200);
    expect(undoHistory(h, at("a"))).toEqual(at("ab"));
    expect(undoHistory(h, at("ab"))).toEqual(at(""));
    expect(undoHistory(h, at(""))).toBeNull();
    expect(redoHistory(h, at(""))).toEqual(at("ab"));
  });

  test("a pause starts a new step, and a new edit clears redo", () => {
    const h = createHistory();
    recordHistory(h, at(""), "insert", 0);
    recordHistory(h, at("a"), "insert", 5000);
    expect(h.undo).toHaveLength(2);
    undoHistory(h, at("ab"));
    recordHistory(h, at("a"), "insert", 6000);
    expect(h.redo).toHaveLength(0);
  });
});

describe("formats", () => {
  test("a pattern types its literals and drops characters no slot takes", () => {
    expect(formatText("5551234567", "(999) 999-9999")).toBe("(555) 123-4567");
    expect(formatText("555", "(999) 999-9999")).toBe("(555");
    expect(formatText("abc123", "AAA-999")).toBe("abc-123");
    expect(formatText("1abc", "AAA-999")).toBe("abc");
    expect(formatText("12345678901", "(999) 999-9999")).toBe("(123) 456-7890");
    expect(formatText("ab1", "\\A-*-*")).toBe("A-a-b");
    expect(unformatText("(555) 123-4567", "(999) 999-9999")).toBe("5551234567");
  });

  test("a number groups its whole part and keeps its decimals", () => {
    const money = { type: "number", decimals: 2 } as const;
    expect(formatText("1234567.891", money)).toBe("1,234,567.89");
    expect(formatText("00012", money)).toBe("12");
    expect(formatText(".5", money)).toBe("0.5");
    expect(formatText("-12", money)).toBe("12");
    expect(formatText("-12", { ...money, negative: true })).toBe("-12");
    expect(formatText("1234,5", { type: "number", separator: ".", decimal: ",", decimals: 1 })).toBe("1.234,5");
    expect(formatText("12.5", { type: "number" })).toBe("125");
    expect(unformatText("1,234.50", money)).toBe("1234.50");
  });

  test("applyFormat keeps the caret after the same characters", () => {
    const phone = "(999) 999-9999";
    expect(applyFormat(at("(555"), at("(5551"), phone)).toEqual(at("(555) 1"));
    // Typing in the middle.
    expect(applyFormat(at("(555) 123", 2), at("(5955) 123", 3), phone)).toEqual(at("(595) 512-3", 3));
    const money = { type: "number", decimals: 2 } as const;
    expect(applyFormat(at("123"), at("1234"), money)).toEqual(at("1,234"));
    expect(applyFormat(at(""), at("."), money)).toEqual(at("0."));
    expect(applyFormat(at("1,234", 1), at("1,2345", 2), money).value).toBe("12,345");
  });

  test("Backspace over a literal takes the character before it", () => {
    expect(applyFormat(at("(555) 1"), at("(555)1", 5), "(999) 999-9999")).toEqual(at("(551", 3));
    expect(applyFormat(at("1,234", 2), at("1234", 1), { type: "number" })).toEqual(at("234", 0));
  });

  test("formatInputMode picks the keyboard", () => {
    expect(formatInputMode(undefined)).toBe("text");
    expect(formatInputMode("(999) 999-9999")).toBe("numeric");
    expect(formatInputMode("AAA-999")).toBe("text");
    expect(formatInputMode({ type: "number", decimals: 2 })).toBe("decimal");
  });
});

describe("layout", () => {
  test("wrapLines breaks at line breaks, then at spaces to fit the width", () => {
    expect(wrapLines("ab\ncd", mono)).toEqual([
      { start: 0, end: 2, text: "ab" },
      { start: 3, end: 5, text: "cd" },
    ]);
    expect(wrapLines("hello big world", mono, 100).map((l) => l.text)).toEqual(["hello big ", "world"]);
    expect(wrapLines("abcdefghijkl", mono, 50).map((l) => l.text)).toEqual(["abcde", "fghij", "kl"]);
    expect(wrapLines("", mono, 50)).toEqual([{ start: 0, end: 0, text: "" }]);
  });

  test("lineOf, caretX and indexAtX", () => {
    const lines = wrapLines("hello big world", mono, 100);
    expect(lineOf(lines, 3)).toBe(0);
    expect(lineOf(lines, 10)).toBe(1);
    expect(caretX(lines[1]!, 12, mono)).toBe(20);
    expect(indexAtX(lines[0]!, 34, mono)).toBe(3);
    expect(indexAtX(lines[1]!, 999, mono)).toBe(15);
  });

  test("scrollIntoView moves as little as it can, inside the content", () => {
    expect(scrollIntoView(0, 50, 52, 100, 300)).toBe(0);
    expect(scrollIntoView(0, 150, 152, 100, 300)).toBe(52);
    expect(scrollIntoView(100, 50, 52, 100, 300)).toBe(50);
    expect(scrollIntoView(0, 290, 292, 100, 300, 20)).toBe(200);
    expect(scrollIntoView(50, 0, 2, 0, 300)).toBe(0);
  });
});

describe("inputLabel", () => {
  test("reads the label, the kind and the value, never a hidden value", () => {
    expect(inputLabel("Email", { value: "ada@example.com" })).toBe("Email, text field, ada@example.com");
    expect(inputLabel("Search", { value: "", placeholder: "Movies, shows" })).toBe("Search, text field, Movies, shows");
    expect(inputLabel("Password", { value: "hunter2", masked: true })).toBe("Password, password field, 7 characters");
    expect(inputLabel("Notes", { value: "", multiline: true, readOnly: true })).toBe("Notes, text area, read only, empty");
    expect(inputLabel(undefined, { value: "x", invalid: true, message: "Too short" })).toBe("text field, x, invalid, Too short");
  });
});
