import { expect, test } from "vitest";
import { mount, type TestNode } from "@tvui-kit/adapter-test";
import { darkTheme } from "../theme";
import { OtpInput } from "./OtpInput";

const c = darkTheme.colors;
const texts = (node: TestNode) => [...node.walk()].filter((n) => n.kind === "text").map((n) => n.text);

test("theme cells: surface fill, border, the active one in the ring; label and help", async () => {
  const { root, host } = await mount(() => <OtpInput autofocus label="Code" description="Sent to your phone" length={4} size="lg" />);
  await Promise.resolve();
  expect(texts(root)).toEqual(["Code", "Sent to your phone"]);
  const field = root.children[1]!;
  expect(host.focused()).toBe(field);
  const [first, second] = field.children;
  const height = darkTheme.typography.lg.lineHeight + 2 * darkTheme.spacing.sm;
  expect(first!.get("height")).toBe(height);
  expect(first!.get("color")).toBe(c.surface);
  expect(first!.get("border")).toEqual({
    width: darkTheme.focus.ringWidth,
    color: c.ring,
  });
  expect(second!.get("border")).toEqual({ width: 2, color: c.border });
});

test("an error turns every cell red and shows its message", async () => {
  const { root } = await mount(() => <OtpInput label="Code" length={3} description="Help" error="Wrong code" separator="-" groups={[1, 2]} />);
  expect(texts(root)).toEqual(["Code", "-", "Wrong code"]);
  expect(root.children[1]!.children[0]!.get("border")).toEqual({
    width: 2,
    color: c.destructive,
  });
});
