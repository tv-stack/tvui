import { expect, test } from "vitest";
import {
  clampNumber,
  formatNumberText,
  isNumberDraft,
  normalizeDigits,
  otpBackspace,
  otpChars,
  otpDelete,
  otpGroups,
  otpInsert,
  otpLabel,
  otpMove,
  parseNumberText,
  stepNumber,
} from "./index";

test("normalizeDigits reads other scripts' digits and full-width signs as ASCII", () => {
  expect(normalizeDigits("１２３")).toBe("123");
  expect(normalizeDigits("٤٥٦")).toBe("456");
  expect(normalizeDigits("۷۸۹")).toBe("789");
  expect(normalizeDigits("१०")).toBe("10");
  expect(normalizeDigits("－１．５")).toBe("-1.5");
  expect(normalizeDigits("−3，5")).toBe("-3,5");
  expect(normalizeDigits("abc 42")).toBe("abc 42");
});

test("drafts: what may be typed on the way to a number", () => {
  for (const ok of ["", "-", "1", "-12", "1.", "1.5", ".5"]) expect(isNumberDraft(ok)).toBe(true);
  for (const bad of ["a", "1.2.3", "--1", "1-", "1,5"]) expect(isNumberDraft(bad)).toBe(false);
  expect(isNumberDraft("1.55", { decimals: 1 })).toBe(false);
  expect(isNumberDraft("1.", { decimals: 0 })).toBe(false);
  expect(isNumberDraft("-1", { negative: false })).toBe(false);
  expect(isNumberDraft("1,5", { decimal: "," })).toBe(true);
});

test("parse and print, with a separator, a decimal comma and fixed decimals", () => {
  expect(parseNumberText("")).toBeNull();
  expect(parseNumberText("-")).toBeNull();
  expect(parseNumberText(".")).toBeNull();
  expect(parseNumberText("12.5")).toBe(12.5);
  expect(parseNumberText("１,２３４", { separator: "," })).toBe(1234);
  expect(parseNumberText("1.234,5", { separator: ".", decimal: "," })).toBe(1234.5);
  expect(formatNumberText(null)).toBe("");
  expect(formatNumberText(1234567.891, { separator: ",", decimals: 2 })).toBe("1,234,567.89");
  expect(formatNumberText(-0.001, { decimals: 1 })).toBe("0.0");
  expect(formatNumberText(1234.5, { separator: ".", decimal: "," })).toBe("1.234,5");
  expect(formatNumberText(0.1 + 0.2)).toBe("0.3");
});

test("stepping follows a browser number field: from min, off-grid values to the grid, kept in range", () => {
  expect(stepNumber(null, 1, {})).toBe(0);
  expect(stepNumber(null, 1, { min: 5 })).toBe(5);
  expect(stepNumber(3, 1, {})).toBe(4);
  expect(stepNumber(0.1, 1, { step: 0.1 })).toBe(0.2);
  expect(stepNumber(3, 1, { min: 1, step: 5 })).toBe(6);
  expect(stepNumber(3, -1, { min: 1, step: 5 })).toBe(1);
  expect(stepNumber(6, 1, { min: 1, step: 5 })).toBe(11);
  expect(stepNumber(9, 10, { max: 10 })).toBe(10);
  expect(stepNumber(-2, -1, { min: 0 })).toBe(0);
  expect(clampNumber(120, { min: 0, max: 100 })).toBe(100);
});

test("otp: fill, paste, backspace, delete, caret moves, groups and labels", () => {
  expect(otpChars("１2a-3", "numeric")).toEqual(["1", "2", "3"]);
  expect(otpChars("ab-1", "alphanumeric")).toEqual(["A", "B", "1"]);
  let s = otpInsert({ code: "", at: 0 }, "1", 4);
  expect(s).toEqual({ code: "1", at: 1 });
  s = otpInsert(s, "x", 4);
  expect(s).toEqual({ code: "1", at: 1 });
  s = otpInsert(s, "234567", 4);
  expect(s).toEqual({ code: "1234", at: 3 });
  // Typing on the last cell replaces it.
  expect(otpInsert(s, "9", 4)).toEqual({ code: "1239", at: 3 });
  expect(otpInsert({ code: "1234", at: 1 }, "7", 4)).toEqual({
    code: "1734",
    at: 2,
  });
  expect(otpBackspace({ code: "1234", at: 3 })).toEqual({ code: "123", at: 3 });
  expect(otpBackspace({ code: "123", at: 3 })).toEqual({ code: "12", at: 2 });
  expect(otpBackspace({ code: "", at: 0 })).toEqual({ code: "", at: 0 });
  expect(otpDelete({ code: "123", at: 0 })).toEqual({ code: "23", at: 0 });
  expect(otpMove({ code: "12", at: 0 }, 5, 6)).toEqual({ code: "12", at: 2 });
  expect(otpMove({ code: "12", at: 1 }, -3, 6)).toEqual({ code: "12", at: 0 });
  expect(otpGroups(6)).toEqual([6]);
  expect(otpGroups(6, 3)).toEqual([3, 3]);
  expect(otpGroups(8, 3)).toEqual([3, 3, 2]);
  expect(otpGroups(6, [2, 4])).toEqual([2, 4]);
  expect(otpLabel({ label: "Code", code: "", length: 6 })).toBe("Code, one-time code, 6 characters");
  expect(otpLabel({ label: "Code", code: "1234", length: 6 })).toBe("Code, one-time code, 4 of 6 entered, 1 2 3 4");
  expect(otpLabel({ code: "12", length: 4, masked: true, disabled: true })).toBe("one-time code, 2 of 4 entered, dimmed");
});
