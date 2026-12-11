import { expect, test, vi } from "vitest";
import { createSignal, flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { darkTheme } from "../theme";
import { Checkbox } from "./Checkbox";

const c = darkTheme.colors;

test("uncontrolled checkbox checks on Enter", async () => {
  const { root } = await mount(() => <Checkbox label="Remember me" />);
  const box = root.children[0]!;
  const mark = box.children[0]!;
  expect(root.label).toBe("Remember me, not checked");
  expect(box.get("border")).toEqual({ width: 3, color: c.border });
  expect(mark.get("alpha")).toBe(0);
  root.press();
  flush();
  expect(root.label).toBe("Remember me, checked");
  expect(box.get("color")).toBe(c.primary);
  expect(mark.get("alpha")).toBe(1);
  expect(root.children[1]!.text).toBe("Remember me");
});

test("controlled checkbox follows its owner", async () => {
  const [checked, setChecked] = createSignal(true);
  const onPressedChange = vi.fn();
  const { root } = await mount(() => <Checkbox label="HDR" pressed={checked()} onPressedChange={onPressedChange} />);
  root.press();
  flush();
  expect(onPressedChange).toHaveBeenLastCalledWith(false);
  expect(root.label).toBe("HDR, checked");
  setChecked(false);
  flush();
  expect(root.label).toBe("HDR, not checked");
});
