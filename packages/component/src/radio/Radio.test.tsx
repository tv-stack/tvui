import { expect, test, vi } from "vitest";
import { flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Text } from "../host";
import { darkTheme } from "../theme";
import { Radio, RadioGroup } from "./Radio";

const c = darkTheme.colors;

test("options make the radios; OK checks one, which shows its dot and a primary ring", async () => {
  const onValueChange = vi.fn();
  const { root, host } = await mount(() => (
    <RadioGroup autofocus options={["Auto", "1080p", { value: "720p", label: "720p", description: "Saves data" }]} defaultValue="Auto" onValueChange={onValueChange} />
  ));
  await Promise.resolve();
  const [auto, hd, sd] = root.children;
  expect(host.focused()).toBe(auto);
  const ring = (radio: typeof auto) => radio!.children[0]!.children[0]!;
  expect(ring(auto).get("border")).toEqual({ width: 3, color: c.primary });
  expect(ring(auto).children[0]!.get("alpha")).toBe(1);
  host.key("down");
  host.key("enter");
  expect(onValueChange).toHaveBeenLastCalledWith("1080p");
  flush();
  expect(ring(hd).children[0]!.get("alpha")).toBe(1);
  expect(ring(auto).children[0]!.get("alpha")).toBe(0);
  expect(ring(auto).get("border")).toEqual({ width: 3, color: c.border });
  expect(sd!.label).toBe("720p, radio button, not selected, 3 of 3, Saves data");
  expect(sd!.children[1]!.children.map((t) => t.text)).toEqual(["720p", "Saves data"]);
});

test("a horizontal group lays its radios in a row with medium spacing; disabled options dim", async () => {
  const { root } = await mount(() => (
    <RadioGroup orientation="horizontal" options={[{ value: 1, label: "One" }, { value: 2, label: "Two", disabled: true }]} />
  ));
  expect(root.orientation).toBe("horizontal");
  expect(root.get("gap")).toBe(darkTheme.spacing.md);
  expect(root.children[1]!.states.has("$disabled")).toBe(true);
});

test("radios as children, with extra content, in sizes", async () => {
  const { root } = await mount(() => (
    <RadioGroup defaultValue="b">
      <Radio value="a" label="Basic" size="sm" />
      <Radio value="b" label="Premium" size="lg">
        <Text>$9.99 a month</Text>
      </Radio>
    </RadioGroup>
  ));
  const [basic, premium] = root.children;
  expect(basic!.children[1]!.children[0]!.get("fontSize" as "x")).toBe(darkTheme.typography.sm.fontSize);
  expect(premium!.label).toBe("Premium, radio button, selected, 2 of 2");
  expect(premium!.children[1]!.children.at(-1)!.children[0]!.text).toBe("$9.99 a month");
  // Sized from its measured label (half the font size per character here): padding, circle, gap, text.
  const lg = darkTheme.typography.lg;
  expect(premium!.get("width")).toBe(2 * darkTheme.spacing.sm + lg.lineHeight - 4 + darkTheme.spacing.sm + Math.ceil(7 * lg.fontSize * 0.5));
  // The group is as wide as its widest radio.
  expect(root.get("width")).toBe(premium!.get("width"));
});
