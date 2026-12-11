import { expect, test, vi } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { Text } from "../host";
import { Tag } from "./Tag";

test("a plain tag is a box, not a focus stop", async () => {
  const { root } = await mount(() => (
    <Tag color="#262626ff">
      <Text>Drama</Text>
    </Tag>
  ));
  expect(root.kind).toBe("box");
  expect(root.get("color")).toBe("#262626ff");
});

test("a filter tag toggles with Enter and announces its state", async () => {
  const onPressedChange = vi.fn();
  const { root } = await mount(() => <Tag label="Drama" onPressedChange={onPressedChange} />);
  expect(root.kind).toBe("focusable");
  expect(root.label).toBe("Drama, not selected");
  root.focus();
  root.host.key("enter");
  expect(onPressedChange).toHaveBeenLastCalledWith(true);
  expect(root.states.has("$pressed")).toBe(true);
  expect(root.label).toBe("Drama, selected");
  root.click();
  expect(root.states.has("$pressed")).toBe(false);
});

test("removable: Delete or Backspace removes it; Enter too when it does nothing else", async () => {
  const onRemove = vi.fn();
  const { root, host } = await mount(() => <Tag label="Ada" onRemove={onRemove} />);
  expect(root.label).toBe("Ada, removable");
  root.focus();
  host.keyDown("Delete");
  host.keyDown("Backspace");
  expect(onRemove).toHaveBeenCalledTimes(2);
  host.key("enter");
  expect(onRemove).toHaveBeenCalledTimes(3);
  const onPress = vi.fn();
  const remove = vi.fn();
  const { root: both, host: h2 } = await mount(() => <Tag label="Sci-fi" onPress={onPress} onRemove={remove} />);
  both.focus();
  h2.key("enter");
  expect(onPress).toHaveBeenCalledOnce();
  expect(remove).not.toHaveBeenCalled();
});

test("disabled: skipped, no press", async () => {
  const onPress = vi.fn();
  const { root } = await mount(() => <Tag label="4K" onPress={onPress} disabled />);
  root.click();
  expect(onPress).not.toHaveBeenCalled();
  expect(root.focusable).toBe(false);
});
