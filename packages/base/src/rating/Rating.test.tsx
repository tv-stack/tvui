import { expect, test, vi } from "vitest";
import { createSignal, flush } from "solid-js";
import { createTestHost, mount } from "@tvui-kit/adapter-test";
import { star, starHalf } from "@tvui-kit/core/icons";
import { Rating, RatingPip } from "./Rating";

type Node = { kind: string; props: Record<string, unknown>; children: Node[]; get(k: string): unknown };
const svg = (n: Node) => decodeURIComponent(String(n.props.src).replace("data:image/svg+xml,", ""));
/** Each star's fill, read from its top icon: hidden (0), `starHalf` (0.5) or `star` (1). */
const fills = (root: { children: Node[] }) =>
  root.children.map((item) => {
    const top = item.children[1]!;
    if (!top.get("alpha")) return 0;
    return svg(top).includes(starHalf.body) ? 0.5 : 1;
  });
/** The pips' fills, read from the width of their clipped fill. */
const pipFills = (root: { children: Node[] }, size = 40) => root.children.map((pip) => ((pip.children[1]!.get("width") as number) ?? 0) / size);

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
  expect(root.children[0]!.children[1]!.get("alpha")).toBe(0.6);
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
  expect(pipFills(root).filter((f) => f === 1)).toHaveLength(7);
});

test("the default item: a solid star in emptyColor, star or starHalf in color on top", async () => {
  const { root } = await mount(() => <Rating readOnly half defaultValue={1.5} count={3} size={32} color="#ff0000ff" emptyColor="#333333ff" />);
  const [full, half, empty] = root.children;
  for (const item of [full!, half!, empty!]) {
    const [under, top] = item.children;
    expect(under!.kind).toBe("image");
    expect(svg(under!)).toContain(star.body);
    expect(svg(under!)).toContain('fill="#fff"');
    expect(under!.get("color")).toBe("#333333ff");
    expect(under!.get("width")).toBe(32);
    expect(top!.get("color")).toBe("#ff0000ff");
  }
  expect(svg(full!.children[1]!)).toContain(star.body);
  expect(full!.children[1]!.get("alpha")).toBe(1);
  expect(svg(half!.children[1]!)).toContain(starHalf.body);
  expect(empty!.children[1]!.get("alpha")).toBe(0);
});

test("an adapter without images draws pips", async () => {
  const host = createTestHost();
  delete (host as { Image?: unknown }).Image;
  const { root } = await mount(() => <Rating readOnly half defaultValue={2.5} />, host);
  expect(root.children[0]!.children[0]!.kind).toBe("box");
  expect(pipFills(root)).toEqual([1, 1, 0.5, 0, 0]);
});
