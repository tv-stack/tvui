import { flush } from "solid-js";
import { expect, test } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { ThemeProvider, darkTheme, lightTheme } from "../theme";
import { Keyboard } from "./Keyboard";

const tick = () => Promise.resolve().then(() => Promise.resolve());

test("theme keys: muted characters, secondary actions, primary Done, sized from the type scale, on a surface panel", async () => {
  const c = darkTheme.colors;
  const { root, host } = await mount(() => <Keyboard autofocus size="lg" />);
  await tick();
  expect(root.get("color")).toBe(c.surface);
  expect(root.get("padding")).toBe(darkTheme.spacing.sm);
  const key = (label: string) => root.find((n) => n.kind === "focusable" && n.label === label)!;
  const one = key("1");
  expect(host.focused()).toBe(one);
  const size = darkTheme.typography.lg.lineHeight + 2 * darkTheme.spacing.sm;
  expect(one.get("width")).toBe(size);
  expect(one.get("height")).toBe(size);
  expect(one.get("color")).toBe(c.muted);
  expect(one.get("scale")).toBe(darkTheme.focus.scale);
  expect(one.get("border")).toEqual({ width: darkTheme.focus.ringWidth, color: c.ring });
  expect(key("Space").get("color")).toBe(c.secondary);
  expect(key("Done").get("color")).toBe(c.primary);
  expect(key("q").get("scale")).toBe(1);
  expect(one.find((n) => n.kind === "text")!.get("fontSize")).toBe(darkTheme.typography.lg.fontSize);
});

test("Shift on takes the primary fill; the light theme reaches the keys", async () => {
  const c = lightTheme.colors;
  const { root } = await mount(() => (
    <ThemeProvider theme={lightTheme}>
      <Keyboard panel={false} />
    </ThemeProvider>
  ));
  const shift = root.find((n) => n.kind === "focusable" && n.label === "Shift, off")!;
  expect(shift.get("color")).toBe(c.secondary);
  shift.press();
  flush();
  expect(shift.get("color")).toBe(c.primary);
  expect(root.find((n) => n.kind === "focusable" && n.label === "Q")!.get("color")).toBe(c.muted);
});
