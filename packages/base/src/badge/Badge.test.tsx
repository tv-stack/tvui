import { expect, test } from "vitest";
import { createSignal, flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Box, Text } from "../host";
import { Badge } from "./Badge";

const pill = (root: { children: any[] }) => root.children[1];

test("a count on the top-end corner of its content, centered on the corner", async () => {
  const { root } = await mount(() => (
    <Badge count={5} color="#dc2626ff" textColor="#ffffffff">
      <Box width={64} height={64} />
    </Badge>
  ));
  const [anchor, badge] = root.children;
  anchor!.layout({ width: 64, height: 64 });
  expect(root.get("width")).toBe(64);
  expect(badge!.get("width")).toBe(32);
  expect(badge!.get("x")).toBe(64 - 16);
  expect(badge!.get("y")).toBe(-16);
  expect(badge!.get("color")).toBe("#dc2626ff");
  expect(badge!.get("radius")).toBe(16);
  expect(badge!.find((n) => n.kind === "text")!.text).toBe("5");
});

test("caps at max, widens with its text, hides at 0", async () => {
  const [count, setCount] = createSignal(120);
  const { root } = await mount(() => (
    <Badge count={count()} size={40}>
      <Box width={100} height={100} />
    </Badge>
  ));
  const badge = pill(root);
  expect(badge.find((n: any) => n.kind === "text").text).toBe("99+");
  // "99+" at 24px is 36 wide in the test adapter, plus 10 on each side.
  expect(badge.get("width")).toBe(56);
  expect(badge.get("scale")).toBe(1);
  setCount(0);
  flush();
  expect(badge.get("scale")).toBe(0);
  expect(badge.get("alpha")).toBe(0);
});

test("dot and placement; offset; a custom content and an icon", async () => {
  const { root } = await mount(() => (
    <Badge dot dotSize={20} placement="bottom-start" offset={[4, -4]}>
      <Box width={80} height={80} />
    </Badge>
  ));
  root.children[0]!.layout({ width: 80, height: 80 });
  const dot = pill(root);
  expect([dot.get("x"), dot.get("y"), dot.get("width"), dot.get("height")]).toEqual([-10 + 4, 80 - 10 - 4, 20, 20]);
  expect(dot.find((n: any) => n.kind === "text")).toBeUndefined();
  const { root: icon } = await mount(() => <Badge icon={<Text>✓</Text>} />);
  expect(icon.children[0]!.get("width")).toBe(32);
  expect(icon.find((n) => n.text === "✓")).toBeDefined();
  const { root: alone } = await mount(() => <Badge content="NEW" size={30} paddingX={8} />);
  expect(alone.get("width")).toBe(3 * 9 + 16);
});

test("content that comes later is wrapped, and the badge stands alone again once it goes", async () => {
  const [poster, setPoster] = createSignal(false);
  const { root } = await mount(() => (
    <Box>
      <Badge count={3}>{poster() && <Box width={64} height={64} />}</Badge>
    </Box>
  ));
  const badge = () => root.children[0]!;
  // Alone: the pill is the badge's only child, at its origin.
  expect(badge().children).toHaveLength(1);
  expect(badge().children[0]!.get("x")).toBe(0);
  setPoster(true);
  flush();
  const [anchor, pill] = badge().children;
  anchor!.layout({ width: 64, height: 64 });
  expect(pill!.get("x")).toBe(64 - 16);
  setPoster(false);
  flush();
  expect(badge().children).toHaveLength(1);
});
