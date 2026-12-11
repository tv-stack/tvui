import { expect, test } from "vitest";
import { createRoot } from "solid-js";
import { isEasing } from "@tvui-kit/core";
import { ThemeProvider, darkTheme, lightTheme, useTheme } from "./Theme";

test("useTheme defaults to darkTheme and reads a provided theme", () => {
  createRoot(() => expect(useTheme()).toBe(darkTheme));
  let seen;
  const Reader = () => {
    seen = useTheme();
    return null;
  };
  const out = createRoot(() => <ThemeProvider theme={lightTheme}><Reader /></ThemeProvider>) as unknown as () => unknown;
  out();
  expect(seen).toBe(lightTheme);
});

test("both themes define every color as 8-digit hex", () => {
  for (const theme of [darkTheme, lightTheme]) {
    for (const color of Object.values(theme.colors)) expect(color).toMatch(/^#[0-9a-f]{8}$/);
  }
});

test("both themes use a named easing every adapter supports", () => {
  for (const theme of [darkTheme, lightTheme]) expect(isEasing(theme.motion.easing)).toBe(true);
});
