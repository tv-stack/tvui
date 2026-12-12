import { expect, test, vi } from "vitest";
import { createSignal, flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Radio, RadioGroup } from "./Radio";

const options = ["Wi-Fi", "Ethernet", "Mobile"];

test("a group checks the radio OK presses, announces its place, and keeps one checked", async () => {
  const onValueChange = vi.fn();
  const { root, host } = await mount(() => (
    <RadioGroup autofocus defaultValue="Wi-Fi" onValueChange={onValueChange}>
      {options.map((o) => (
        <Radio value={o} label={o} />
      ))}
    </RadioGroup>
  ));
  await Promise.resolve();
  const [wifi, ethernet] = root.children;
  expect(host.focused()).toBe(wifi);
  expect(wifi!.label).toBe("Wi-Fi, radio button, selected, 1 of 3");
  expect(wifi!.states.has("$pressed")).toBe(true);
  // The arrows only move focus.
  host.key("down");
  expect(host.focused()).toBe(ethernet);
  expect(onValueChange).not.toHaveBeenCalled();
  host.key("enter");
  expect(onValueChange).toHaveBeenLastCalledWith("Ethernet");
  expect(ethernet!.label).toBe("Ethernet, radio button, selected, 2 of 3");
  expect(wifi!.states.has("$pressed")).toBe(false);
  // Pressing the checked one again does nothing.
  host.key("enter");
  expect(onValueChange).toHaveBeenCalledTimes(1);
});

test("focus entering a group lands on the checked radio", async () => {
  const { root } = await mount(() => (
    <RadioGroup defaultValue="Mobile">
      {options.map((o) => (
        <Radio value={o} label={o} />
      ))}
    </RadioGroup>
  ));
  expect(root.selected).toBe(2);
});

test("followFocus checks the radio focus moves to; a click checks too", async () => {
  const [value, setValue] = createSignal<string | null>(null);
  const { root, host } = await mount(() => (
    <RadioGroup followFocus value={value()} onValueChange={setValue}>
      {options.map((o) => (
        <Radio value={o} label={o} />
      ))}
    </RadioGroup>
  ));
  root.children[1]!.focus();
  flush();
  expect(value()).toBe("Ethernet");
  root.children[2]!.click();
  flush();
  expect(value()).toBe("Mobile");
  expect(host.focused()).toBe(root.children[2]);
});

test("a disabled group, and a disabled radio, refuse checks and are skipped", async () => {
  const onValueChange = vi.fn();
  const { root } = await mount(() => (
    <RadioGroup disabled onValueChange={onValueChange}>
      <Radio value="a" label="A" />
    </RadioGroup>
  ));
  expect(root.children[0]!.focusable).toBe(false);
  root.children[0]!.press();
  expect(onValueChange).not.toHaveBeenCalled();
  const { root: one } = await mount(() => (
    <RadioGroup onValueChange={onValueChange}>
      <Radio value="a" label="A" />
      <Radio value="b" label="B" disabled />
    </RadioGroup>
  ));
  expect(one.children[1]!.label).toBe("B, radio button, not selected, 2 of 2");
  expect(one.children[1]!.states.has("$disabled")).toBe(true);
});

test("a radio on its own checks once and stays checked; a description is read last", async () => {
  const onCheckedChange = vi.fn();
  const { root } = await mount(() => <Radio label="Agree" description="Required" onCheckedChange={onCheckedChange} />);
  expect(root.label).toBe("Agree, radio button, not selected, Required");
  root.press();
  flush();
  root.press();
  flush();
  expect(onCheckedChange).toHaveBeenCalledTimes(1);
  expect(root.label).toBe("Agree, radio button, selected, Required");
});
