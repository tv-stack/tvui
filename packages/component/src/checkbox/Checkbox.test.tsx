import { expect, test, vi } from "vitest";
import { createRoot, createSignal, flush } from "solid-js";
import type { ElementNode } from "@solidtv/solid";
import { darkTheme } from "../theme";
import { Checkbox } from "./Checkbox";

const enter = (el: ElementNode) => (el.onEnter as Function).call(el, {}, el, el);
const c = darkTheme.colors;

test("uncontrolled checkbox checks on Enter", () => {
  const el = createRoot(() => <Checkbox label="Remember me" />) as unknown as ElementNode;
  const box = el.children[0] as ElementNode;
  const mark = box.children[0] as ElementNode;
  expect(el.announce).toBe("Remember me, not checked");
  expect(mark.alpha).toBe(0);
  enter(el);
  flush();
  expect(el.announce).toBe("Remember me, checked");
  expect(box.color).toBe(c.primary);
  expect(mark.alpha).toBe(1);
});

test("controlled checkbox follows its owner", () => {
  const [checked, setChecked] = createSignal(true);
  const onPressedChange = vi.fn();
  const el = createRoot(() => (
    <Checkbox label="HDR" pressed={checked()} onPressedChange={onPressedChange} />
  )) as unknown as ElementNode;
  enter(el);
  flush();
  expect(onPressedChange).toHaveBeenLastCalledWith(false);
  expect(el.announce).toBe("HDR, checked");
  setChecked(false);
  flush();
  expect(el.announce).toBe("HDR, not checked");
});
