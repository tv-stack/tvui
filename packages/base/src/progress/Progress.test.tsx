import { expect, test } from "vitest";
import { createSignal, flush } from "solid-js";
import { mount, type TestNode } from "@tvui-kit/adapter-test";
import { Progress, ProgressCircle } from "./Progress";

const track = (root: TestNode, i = 0) => root.children[i]!;
const fill = (root: TestNode, i = 0) => track(root, i).children.at(-1)!;

test("the indicator is as wide as the value is far along, and follows it", async () => {
  const [value, setValue] = createSignal(25);
  const { root } = await mount(() => <Progress value={value()} width={400} height={8} indicator={{ color: "#3b82f6ff" }} track={{ color: "#262626ff" }} />);
  expect(track(root).get("color")).toBe("#262626ff");
  expect(track(root).get("clip")).toBe(true);
  expect(fill(root).get("width")).toBe(100);
  expect(fill(root).get("height")).toBe(8);
  expect(fill(root).get("color")).toBe("#3b82f6ff");
  expect(fill(root).props.transition).toEqual({ width: { duration: 300, easing: "ease-out" } });
  setValue(150);
  flush();
  expect(fill(root).get("width")).toBe(400);
});

test("min and max set the range", async () => {
  const { root } = await mount(() => <Progress value={15} min={10} max={20} width={200} height={8} />);
  expect(fill(root).get("width")).toBe(100);
});

test("a buffer draws under the indicator", async () => {
  const { root } = await mount(() => <Progress value={20} buffer={60} width={500} height={8} bufferIndicator={{ color: "#ffffff66" }} />);
  const [buffer, indicator] = track(root).children;
  expect(buffer!.get("width")).toBe(300);
  expect(buffer!.get("color")).toBe("#ffffff66");
  expect(indicator!.get("width")).toBe(100);
});

test("steps split the bar into segments filled in turn", async () => {
  const { root } = await mount(() => <Progress value={50} steps={4} stepGap={10} width={430} height={8} />);
  expect(root.children).toHaveLength(4);
  expect(root.get("gap")).toBe(10);
  expect(track(root, 0).get("width")).toBe(100);
  expect([0, 1, 2, 3].map((i) => fill(root, i).get("width"))).toEqual([100, 100, 0, 0]);
});

test("an unknown progress slides a segment across the track on the frame clock", async () => {
  const { root, host, dispose } = await mount(() => <Progress indeterminate width={1000} height={8} />);
  expect(host.frameListeners).toBe(1);
  host.advance(800);
  const middle = { x: fill(root).get("x")!, width: fill(root).get("width")! };
  expect(middle.width).toBeGreaterThan(300);
  host.advance(400);
  expect(fill(root).get("x")).toBeGreaterThan(middle.x);
  expect(fill(root).props.transition).toBeUndefined();
  dispose();
  expect(host.frameListeners).toBe(0);
});

test("while motion is reduced, an unknown progress pulses in place; animated={false} holds it still", async () => {
  const mounted = await mount(() => <Progress indeterminate width={1000} height={8} />);
  mounted.host.setReducedMotion(true);
  mounted.host.advance(400);
  expect(fill(mounted.root).get("x")).toBe(0);
  expect(fill(mounted.root).get("width")).toBe(1000);
  expect(fill(mounted.root).get("alpha")).toBeLessThan(1);
  mounted.dispose();

  const still = await mount(() => <Progress indeterminate animated={false} width={1000} height={8} />);
  expect(still.host.frameListeners).toBe(0);
  expect(fill(still.root).get("alpha")).toBe(0.5);
});

test("announceEvery reads each milestone once, and the end", async () => {
  const [value, setValue] = createSignal(0);
  const { host } = await mount(() => <Progress label="Downloading" value={value()} announceEvery={0.25} width={100} height={8} />);
  for (const v of [10, 20, 30, 40, 60, 100]) {
    setValue(v);
    flush();
  }
  expect(host.spoken).toEqual(["Downloading, 30 percent", "Downloading, 60 percent", "Downloading, 100 percent"]);
});

test("valueText reads in place of the percentage", async () => {
  const [value, setValue] = createSignal(1);
  const { host } = await mount(() => (
    <Progress label="Installing" value={value()} max={4} valueText={(v) => `${v} of 4 packages`} announceEvery={0.5} width={100} height={8} />
  ));
  setValue(2);
  flush();
  expect(host.spoken).toEqual(["Installing, 2 of 4 packages"]);
});

test("ProgressCircle fills its dots clockwise, the edge dot partly", async () => {
  const { root } = await mount(() => <ProgressCircle value={30} dots={10} size={100} track={{ color: "#262626ff" }} indicator={{ color: "#3b82f6ff" }} />);
  const ring = root.children[0]!;
  const dots = ring.children.slice(0, 10);
  expect(dots).toHaveLength(10);
  const alphas = dots.map((d) => d.children[1]!.get("alpha"));
  expect(alphas.slice(0, 4).map((a) => Math.round(a! * 10) / 10)).toEqual([1, 1, 1, 0]);
  expect(dots[0]!.children[0]!.get("color")).toBe("#262626ff");
  expect(dots[0]!.get("x")).toBeCloseTo(43.75);
});

test("ProgressCircle draws its children in the middle and chases while indeterminate", async () => {
  const { root, host } = await mount(() => (
    <ProgressCircle indeterminate dots={8} size={80}>
      <></>
    </ProgressCircle>
  ));
  const ring = root.children[0]!;
  const lit = () => ring.children.slice(0, 8).findIndex((d) => d.children[0]!.get("alpha") === 1);
  const first = lit();
  host.advance(250);
  expect(lit()).not.toBe(first);
});
