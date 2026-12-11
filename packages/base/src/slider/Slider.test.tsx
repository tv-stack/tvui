import { afterEach, expect, test, vi } from "vitest";
import { createSignal, flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Slider, type SliderState } from "./Slider";

afterEach(() => vi.useRealTimers());

test("the arrows along it step the value and commit; across it they are left to navigation", async () => {
  const onValueChange = vi.fn();
  const onValueCommit = vi.fn();
  const { root, host } = await mount(() => (
    <Slider autofocus label="Volume" defaultValue={40} step={5} onValueChange={onValueChange} onValueCommit={onValueCommit} />
  ));
  expect(root.label).toBe("Volume, slider, 40");
  expect(host.focused()).toBe(root);
  expect(host.keyDown("ArrowRight")).toBe(true);
  expect(onValueChange).toHaveBeenLastCalledWith(45);
  expect(onValueCommit).toHaveBeenLastCalledWith(45);
  expect(root.label).toBe("Volume, slider, 45");
  expect(host.spoken.at(-1)).toBe("45");
  host.keyDown("PageDown");
  expect(onValueChange).toHaveBeenLastCalledWith(0);
  host.keyDown("End");
  expect(onValueChange).toHaveBeenLastCalledWith(100);
  // At the end the key is still taken, and nothing changes.
  const calls = onValueChange.mock.calls.length;
  expect(host.keyDown("ArrowRight")).toBe(true);
  expect(onValueChange).toHaveBeenCalledTimes(calls);
  expect(root.props.onKeyDown!({ key: "ArrowUp", shift: false, ctrl: false, alt: false, meta: false, repeat: false })).toBe(false);
});

test("a held key speeds up, and commits once after its last repeat", async () => {
  vi.useFakeTimers();
  const onValueCommit = vi.fn();
  const { host } = await mount(() => <Slider autofocus max={1000} onValueCommit={onValueCommit} />);
  host.keyDown("ArrowRight");
  expect(onValueCommit).toHaveBeenCalledTimes(1);
  for (let i = 0; i < 30; i++) host.keyDown("ArrowRight", { repeat: true });
  expect(onValueCommit).toHaveBeenCalledTimes(1);
  vi.advanceTimersByTime(300);
  expect(onValueCommit).toHaveBeenCalledTimes(2);
  // The press and 5 repeats one step each, then 8 repeats of 2, 10 of 5 and 7 of 10.
  expect(onValueCommit).toHaveBeenLastCalledWith(1 + 5 + 16 + 50 + 70);
});

test("a vertical slider steps with Up and Down, its maximum at the top", async () => {
  let state!: SliderState;
  const { root, host } = await mount(() => <Slider autofocus orientation="vertical" length={232} thumbSize={32} sliderRef={(s) => (state = s)} />);
  host.keyDown("ArrowUp");
  expect(state.value()).toBe(1);
  expect(root.get("height")).toBe(232);
  // Track from 16 to 216: y 66 is three quarters up.
  root.pointerDown(16, 66);
  expect(state.value()).toBe(75);
});

test("a press jumps the thumb there, a drag follows, the release commits; a canceled press restores", async () => {
  const onValueCommit = vi.fn();
  let state!: SliderState;
  const { root } = await mount(() => <Slider length={232} thumbSize={32} onValueCommit={onValueCommit} sliderRef={(s) => (state = s)} />);
  expect(root.pointerDown(16 + 50, 16)).toBe(true);
  expect(state.value()).toBe(25);
  expect(state.dragging()).toBe(true);
  root.pointerMove(16 + 150, 16);
  expect(state.value()).toBe(75);
  root.pointerUp(16 + 150, 16);
  expect(onValueCommit).toHaveBeenLastCalledWith(75);
  root.pointerDown(16, 16, { pointerType: "touch" });
  root.pointerMove(400, 16);
  expect(state.value()).toBe(100);
  root.pointerUp(400, 16, { canceled: true });
  expect(state.value()).toBe(75);
  expect(onValueCommit).toHaveBeenCalledTimes(1);
});

test("a range: OK switches the thumb the arrows move; a press takes the nearer thumb; thumbs never cross", async () => {
  const [value, setValue] = createSignal<readonly [number, number] | number>([20, 80]);
  let state!: SliderState;
  const { root, host } = await mount(() => (
    <Slider autofocus label="Price" minGap={10} value={value()} onValueChange={setValue} formatValue={(v) => `$${v}`} sliderRef={(s) => (state = s)} length={232} thumbSize={32} />
  ));
  expect(root.label).toBe("Price, range slider, $20 to $80, adjusting maximum");
  host.keyDown("ArrowRight");
  expect(value()).toEqual([20, 81]);
  host.key("enter");
  expect(root.label).toBe("Price, range slider, $20 to $81, adjusting minimum");
  host.keyDown("End");
  expect(value()).toEqual([71, 81]);
  root.pointerDown(16 + 20, 16);
  expect(state.active()).toBe(0);
  expect(value()).toEqual([10, 81]);
  root.pointerUp(16 + 20, 16);
  flush();
  expect(root.children.filter((n) => n.get("width") === 32)).toHaveLength(2);
});

test("disabled: no keys, no presses", async () => {
  const onValueChange = vi.fn();
  const { root } = await mount(() => <Slider disabled label="Brightness" defaultValue={50} onValueChange={onValueChange} />);
  expect(root.focusable).toBe(false);
  expect(root.pointerDown(0, 0)).toBe(false);
  expect(onValueChange).not.toHaveBeenCalled();
  expect(root.label).toBe("Brightness, slider, 50, disabled");
});

test("marks draw a tick each, and their labels", async () => {
  const { root } = await mount(() => (
    <Slider min={0.5} max={2} step={0.25} defaultValue={1} marks={[{ value: 0.5, label: "0.5x" }, { value: 1, label: "1x" }, { value: 2 }]} />
  ));
  const texts = root.children.filter((n) => n.text !== "").map((n) => n.text);
  expect(texts).toEqual(["0.5x", "1x"]);
});
