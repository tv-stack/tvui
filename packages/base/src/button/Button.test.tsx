import { expect, test, vi } from "vitest";
import { createSignal, flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Button } from "./Button";

test("Enter calls onPress; label is what is announced", async () => {
  const onPress = vi.fn();
  const { root, host } = await mount(() => <Button label="Play" onPress={onPress} />);
  expect(root.kind).toBe("focusable");
  expect(root.label).toBe("Play");
  root.focus();
  host.key("enter");
  expect(onPress).toHaveBeenCalledOnce();
});

test("disabled ignores Enter, cannot take focus and sets $disabled, reactively", async () => {
  const onPress = vi.fn();
  const [disabled, setDisabled] = createSignal(true);
  const { root } = await mount(() => <Button disabled={disabled()} onPress={onPress} />);
  root.press();
  expect(onPress).not.toHaveBeenCalled();
  expect(root.focusable).toBe(false);
  expect(root.states.has("$disabled")).toBe(true);

  setDisabled(false);
  flush();
  root.press();
  expect(onPress).toHaveBeenCalledOnce();
  expect(root.focusable).toBe(true);
  expect(root.states.has("$disabled")).toBe(false);
});

test("style, state styles and direct props resolve in that order", async () => {
  const { root } = await mount(() => (
    <Button color="#111111ff" style={{ color: "#000000ff", radius: 8, $focus: { color: "#3b82f6ff" }, $disabled: { alpha: 0.4 } }} />
  ));
  expect(root.get("color")).toBe("#111111ff");
  expect(root.get("radius")).toBe(8);
  root.focus();
  expect(root.get("color")).toBe("#3b82f6ff");
});
