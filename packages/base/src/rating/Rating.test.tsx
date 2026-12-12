import { expect, test, vi } from "vitest";
import { createSignal, flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Rating, RatingPip } from "./Rating";

const fills = (root: { children: { children: { get(k: "width"): number | undefined }[] }[] }, size = 40) =>
  root.children.map((pip) => (pip.children[1]!.get("width") ?? 0) / size);

test("Left and Right change it by one, digits set it, Home clears it; it is announced", async () => {
  const onValueChange = vi.fn();
  const { root, host } = await mount(() => <Rating autofocus label="Your rating" defaultValue={3} onValueChange={onValueChange} />);
  expect(root.label).toBe("Your rating, 3 of 5 stars");
  expect(fills(root)).toEqual([1, 1, 1, 0, 0]);
  host.keyDown("ArrowRight");
  expect(onValueChange).toHaveBeenLastCalledWith(4);
  expect(host.spoken.at(-1)).toBe("4 of 5");
  host.keyDown("2");
  expect(onValueChange).toHaveBeenLastCalledWith(2);
  host.keyDown("Home");
  expect(root.label).toBe("Your rating, not rated, 5 stars");
  expect(host.keyDown("ArrowLeft")).toBe(true);
  expect(host.keyDown("ArrowDown")).toBe(false);
});

test("halves: the arrows step by a half, a pointer picks the half it is on", async () => {
  const [value, setValue] = createSignal(2);
  const { root } = await mount(() => <Rating half value={value()} onValueChange={setValue} size={40} spacing={10} />);
  root.props.onKeyDown!({ key: "ArrowRight", shift: false, ctrl: false, alt: false, meta: false, repeat: false });
  flush();
  expect(value()).toBe(2.5);
  expect(fills(root)).toEqual([1, 1, 0.5, 0, 0]);
  // Items are 50 apart with the gap: x 160 is the left half of the fourth.
  root.click(160, 20);
  flush();
  expect(value()).toBe(3.5);
});

test("hover previews, a click sets, a click on the current value clears", async () => {
  const onValueChange = vi.fn();
  const { root } = await mount(() => <Rating defaultValue={1} onValueChange={onValueChange} />);
  root.hover({ x: 200, y: 20 });
  flush();
  expect(fills(root)).toEqual([1, 1, 1, 1, 1]);
  expect(root.children[0]!.children[1]!.children[0]!.get("alpha")).toBe(0.6);
  root.hover(null);
  flush();
  expect(fills(root)).toEqual([1, 0, 0, 0, 0]);
  root.click(100, 20);
  flush();
  expect(onValueChange).toHaveBeenLastCalledWith(3);
  root.click(100, 20);
  flush();
  expect(onValueChange).toHaveBeenLastCalledWith(0);
});

test("readOnly draws the value and takes no focus; a custom item and count", async () => {
  const { root } = await mount(() => <Rating readOnly defaultValue={7} count={10} item={(p) => <RatingPip {...p} />} />);
  expect(root.focusable).toBe(false);
  expect(root.children).toHaveLength(10);
  expect(fills(root).filter((f) => f === 1)).toHaveLength(7);
});
