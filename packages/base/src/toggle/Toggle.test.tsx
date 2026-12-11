import { expect, test, vi } from "vitest";
import { createRoot, createSignal, flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Toggle, createToggle } from "./Toggle";

test("uncontrolled toggle flips on Enter and announces its state", async () => {
  const onPressedChange = vi.fn();
  const { root } = await mount(() => <Toggle label="Subtitles" onPressedChange={onPressedChange} />);
  expect(root.label).toBe("Subtitles, off");
  root.press();
  flush();
  expect(onPressedChange).toHaveBeenLastCalledWith(true);
  expect(root.states.has("$pressed")).toBe(true);
  expect(root.label).toBe("Subtitles, on");
});

test("controlled toggle only changes through its owner", async () => {
  const [pressed, setPressed] = createSignal(false);
  const onPressedChange = vi.fn();
  const { root } = await mount(() => <Toggle pressed={pressed()} onPressedChange={onPressedChange} />);
  root.press();
  flush();
  expect(onPressedChange).toHaveBeenLastCalledWith(true);
  expect(root.states.has("$pressed")).toBe(false);
  setPressed(true);
  flush();
  expect(root.states.has("$pressed")).toBe(true);
});

test("disabled toggle ignores Enter and keeps $disabled next to $pressed", async () => {
  const onPressedChange = vi.fn();
  const { root } = await mount(() => <Toggle disabled defaultPressed onPressedChange={onPressedChange} />);
  root.press();
  expect(onPressedChange).not.toHaveBeenCalled();
  expect(root.focusable).toBe(false);
  expect([...root.states].sort()).toEqual(["$disabled", "$pressed"]);
});

test("createToggle starts from defaultPressed", () => {
  const [pressed, toggle] = createRoot(() => createToggle({ defaultPressed: true }));
  expect(pressed()).toBe(true);
  toggle();
  flush();
  expect(pressed()).toBe(false);
});
