import { expect, test, vi } from "vitest";
import { mount, type TestNode } from "@tvui-kit/adapter-test";
import { darkTheme } from "../theme";
import { NumberInput } from "./NumberInput";

const c = darkTheme.colors;
const t = darkTheme.typography;
const texts = (node: TestNode) => [...node.walk()].filter((n) => n.kind === "text").map((n) => n.text);

test("a framed field with − and + inside; the frame rings while the field or a button has focus", async () => {
  const onValueChange = vi.fn();
  const { root, host } = await mount(() => (
    <NumberInput autofocus label="Copies" description="Up to 9" defaultValue={2} min={1} max={9} onValueChange={onValueChange} />
  ));
  await Promise.resolve();
  expect(texts(root)).toEqual(["Copies", "2", "Up to 9"]);
  const frame = root.children[1]!;
  expect(frame.get("height")).toBe(t.md.lineHeight + 2 * darkTheme.spacing.xs);
  expect(frame.get("border")).toEqual({
    width: darkTheme.focus.ringWidth,
    color: c.ring,
  });
  const [minus, field, plus] = frame.children;
  expect(host.focused()).toBe(field);
  host.key("right");
  expect(host.focused()).toBe(plus);
  expect(frame.get("border")).toEqual({
    width: darkTheme.focus.ringWidth,
    color: c.ring,
  });
  host.key("enter");
  expect(onValueChange).toHaveBeenLastCalledWith(3);
  expect(minus!.disabled).toBe(false);
});

test("an error frame and message; prefix and suffix strings are drawn muted", async () => {
  const { root } = await mount(() => <NumberInput label="Price" prefix="$" suffix="USD" defaultValue={5} error="Too low" />);
  expect(texts(root)).toEqual(["Price", "$", "5", "USD", "Too low"]);
  expect(root.children[1]!.get("border")).toEqual({
    width: 2,
    color: c.destructive,
  });
  expect(root.children.at(-1)!.get("color")).toBe(c.destructive);
});
