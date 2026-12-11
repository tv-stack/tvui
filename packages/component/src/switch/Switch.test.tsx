import { expect, test, vi } from "vitest";
import { createRoot, flush } from "solid-js";
import type { ElementNode } from "@solidtv/solid";
import { darkTheme } from "../theme";
import { Switch } from "./Switch";

const enter = (el: ElementNode) => (el.onEnter as Function).call(el, {}, el, el);
const c = darkTheme.colors;

test("Enter switches it on: track color, knob position, state and announcement follow", () => {
  const onPressedChange = vi.fn();
  const el = createRoot(() => <Switch label="Autoplay" onPressedChange={onPressedChange} />) as unknown as ElementNode;
  const track = el.children[1] as ElementNode;
  const knob = track.children[0] as ElementNode;
  expect(el.announce).toBe("Autoplay, off");
  expect(track.color).toBe(c.muted);
  const offX = knob.x;

  enter(el);
  flush();
  expect(onPressedChange).toHaveBeenLastCalledWith(true);
  expect(el.states.has("$pressed")).toBe(true);
  expect(el.announce).toBe("Autoplay, on");
  expect(track.color).toBe(c.primary);
  expect(knob.x).toBeGreaterThan(offX);
});

test("disabled switch ignores Enter and is skipped by navigation", () => {
  const onPressedChange = vi.fn();
  const el = createRoot(() => <Switch label="Autoplay" disabled onPressedChange={onPressedChange} />) as unknown as ElementNode;
  enter(el);
  expect(onPressedChange).not.toHaveBeenCalled();
  expect(el.skipFocus).toBe(true);
});
