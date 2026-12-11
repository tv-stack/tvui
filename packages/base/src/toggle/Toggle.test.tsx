import { expect, test, vi } from "vitest";
import { createRoot, createSignal, flush } from "solid-js";
import type { ElementNode } from "@solidtv/solid";
import { Toggle, createToggle } from "./Toggle";

const enter = (el: ElementNode) => (el.onEnter as Function).call(el, {}, el, el);

test("uncontrolled toggle flips on Enter and announces its state", () => {
  const onPressedChange = vi.fn();
  const el = createRoot(() => <Toggle label="Subtitles" onPressedChange={onPressedChange} />) as unknown as ElementNode;
  expect(el.announce).toBe("Subtitles, off");
  enter(el);
  flush();
  expect(onPressedChange).toHaveBeenLastCalledWith(true);
  expect(el.states.has("$pressed")).toBe(true);
  expect(el.announce).toBe("Subtitles, on");
});

test("controlled toggle only changes through its owner", () => {
  const [pressed, setPressed] = createSignal(false);
  const onPressedChange = vi.fn();
  const el = createRoot(() => <Toggle pressed={pressed()} onPressedChange={onPressedChange} />) as unknown as ElementNode;
  enter(el);
  flush();
  expect(onPressedChange).toHaveBeenLastCalledWith(true);
  expect(el.states.has("$pressed")).toBe(false);
  setPressed(true);
  flush();
  expect(el.states.has("$pressed")).toBe(true);
});

test("disabled toggle ignores Enter", () => {
  const onPressedChange = vi.fn();
  const el = createRoot(() => <Toggle disabled onPressedChange={onPressedChange} />) as unknown as ElementNode;
  enter(el);
  expect(onPressedChange).not.toHaveBeenCalled();
  expect(el.skipFocus).toBe(true);
});

test("createToggle starts from defaultPressed", () => {
  const [pressed, toggle] = createRoot(() => createToggle({ defaultPressed: true }));
  expect(pressed()).toBe(true);
  toggle();
  flush();
  expect(pressed()).toBe(false);
});
