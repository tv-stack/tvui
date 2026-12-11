import { expect, test, vi } from "vitest";
import { createRoot } from "solid-js";
import type { ElementNode } from "@solidtv/solid";
import { darkTheme } from "../theme";
import { Button } from "./Button";

const enter = (el: ElementNode) => (el.onEnter as Function).call(el, {}, el, el);
const c = darkTheme.colors;

test("primary md button: theme colors, size, focus style, label and Enter", () => {
  const onPress = vi.fn();
  const el = createRoot(() => <Button onPress={onPress}>Play</Button>) as unknown as ElementNode;
  expect(el.color).toBe(c.primary);
  expect(el.height).toBe(darkTheme.typography.md.lineHeight + 2 * darkTheme.spacing.xs);
  expect(el.style?.$focus).toMatchObject({ scale: darkTheme.focus.scale, border: { color: c.ring } });
  expect(el.announce).toBe("Play");
  enter(el);
  expect(onPress).toHaveBeenCalledOnce();
  const text = el.children[0] as ElementNode;
  expect(text.color).toBe(c.primaryForeground);
  expect(text.text).toBe("Play");
});

test("variants and sizes map to tokens", () => {
  const danger = createRoot(() => <Button variant="danger" size="lg">Delete</Button>) as unknown as ElementNode;
  expect(danger.color).toBe(c.destructive);
  expect(danger.height).toBe(darkTheme.typography.lg.lineHeight + 2 * darkTheme.spacing.xs);
  const ghost = createRoot(() => <Button variant="ghost" label="Back to home">Back</Button>) as unknown as ElementNode;
  expect(ghost.color).toBe("#00000000");
  expect(ghost.announce).toBe("Back to home");
});

test("fits its text unless a width is given", () => {
  const fit = createRoot(() => <Button>Play</Button>) as unknown as ElementNode;
  expect(fit.style?.justifyContent).toBe("flexStart");
  const fixed = createRoot(() => <Button width={320}>Play</Button>) as unknown as ElementNode;
  expect(fixed.style?.justifyContent).toBe("center");
});
