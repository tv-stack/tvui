import { expect, test, vi } from "vitest";
import { createRoot, createSignal, flush } from "solid-js";
import type { ElementNode } from "@solidtv/solid";
import { Button } from "./Button";

const enter = (el: ElementNode) => (el.onEnter as Function).call(el, {}, el, el);

test("Enter calls onPress and is consumed", () => {
  const onPress = vi.fn();
  const el = createRoot(() => <Button label="Play" onPress={onPress} />) as unknown as ElementNode;
  expect(enter(el)).toBe(true);
  expect(onPress).toHaveBeenCalledOnce();
  expect(el.announce).toBe("Play");
  expect(el.skipFocus).toBe(false);
});

test("disabled ignores Enter, skips focus and sets $disabled, reactively", () => {
  const onPress = vi.fn();
  const [disabled, setDisabled] = createSignal(true);
  const el = createRoot(() => <Button disabled={disabled()} onPress={onPress} />) as unknown as ElementNode;
  enter(el);
  expect(onPress).not.toHaveBeenCalled();
  expect(el.skipFocus).toBe(true);
  expect(el.states.has("$disabled")).toBe(true);

  setDisabled(false);
  flush();
  enter(el);
  expect(onPress).toHaveBeenCalledOnce();
  expect(el.skipFocus).toBe(false);
  expect(el.states.has("$disabled")).toBe(false);
});
