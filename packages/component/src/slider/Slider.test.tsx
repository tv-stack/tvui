import { expect, test, vi } from "vitest";
import { flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { darkTheme } from "../theme";
import { Slider } from "./Slider";

const c = darkTheme.colors;

test("label and value above the track; the value follows the keys; the thumb grows with focus", async () => {
  const onValueChange = vi.fn();
  const { root, host } = await mount(() => (
    <Slider autofocus label="Volume" defaultValue={40} formatValue={(v) => `${v}%`} onValueChange={onValueChange} />
  ));
  await Promise.resolve();
  const [header, track] = root.children;
  expect(header!.children.map((t) => t.text)).toEqual(["Volume", "40%"]);
  expect(host.focused()).toBe(track);
  host.keyDown("ArrowRight");
  flush();
  expect(onValueChange).toHaveBeenLastCalledWith(41);
  expect(header!.children[1]!.text).toBe("41%");
  const thumb = track!.children.at(-1)!.children[0]!;
  expect(thumb.get("scale")).toBe(darkTheme.focus.scale);
  expect(thumb.get("border")).toEqual({ width: darkTheme.focus.ringWidth, color: c.ring });
  host.setFocused(null);
  flush();
  expect(thumb.get("scale")).toBe(1);
  expect(track!.get("width")).toBe(640);
});

test("a range shows both ends; sizes set the track and the thumbs; a color of its own", async () => {
  const { root } = await mount(() => <Slider label="Price" size="lg" color="#22c55eff" defaultValue={[20, 80]} formatValue={(v) => `$${v}`} />);
  const [header, track] = root.children;
  expect(header!.children[1]!.text).toBe("$20 – $80");
  expect(track!.children[1]!.get("color")).toBe("#22c55eff");
  expect(track!.children[0]!.get("height")).toBe(12);
  expect(track!.children.at(-1)!.get("width")).toBe(40);
});

test("no label row without a label; disabled dims", async () => {
  const { root } = await mount(() => <Slider disabled defaultValue={5} />);
  expect(root.children).toHaveLength(1);
  expect(root.get("alpha")).toBe(0.4);
});
