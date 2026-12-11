import { expect, test } from "vitest";
import { createRoot } from "solid-js";
import { ThemeProvider, useTheme, type ThemeTokens } from "./Theme";

const theme = { focus: { ringWidth: 4, scale: 1.1 } } as ThemeTokens;

test("useTheme reads the provided theme", () => {
  let seen: ThemeTokens | undefined;
  const Reader = () => {
    seen = useTheme();
    return null;
  };
  const out: any = createRoot(() => (
    <ThemeProvider theme={theme}>
      <Reader />
    </ThemeProvider>
  ));
  out(); // the provider's children are lazy until read
  expect(seen).toBe(theme);
});

test("useTheme falls back, and throws with no theme at all", () => {
  createRoot(() => {
    expect(useTheme(theme)).toBe(theme);
    expect(() => useTheme()).toThrow(/no ThemeProvider/);
  });
});
