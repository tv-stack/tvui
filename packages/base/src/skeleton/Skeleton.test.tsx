import { expect, test, vi } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { List } from "../list";
import { Skeleton } from "./Skeleton";

test("a pulse breathes the block's opacity on the clock", async () => {
  const { root, host } = await mount(() => <Skeleton width={300} height={30} color="#262626ff" radius={8} />);
  expect(root.kind).toBe("box");
  expect(root.get("color")).toBe("#262626ff");
  expect(root.get("alpha")).toBe(1);
  host.advance(1000);
  expect(root.get("alpha")).toBeCloseTo(0.5, 1);
});

test("a shimmer sweeps a clipped band across the block", async () => {
  const { root, host } = await mount(() => <Skeleton animation="shimmer" width={400} height={200} color="#262626ff" highlight="#ffffff22" />);
  expect(root.get("clip")).toBe(true);
  const band = root.children[0]!;
  expect(band.children).toHaveLength(5);
  expect(band.children[0]!.get("color")).toBe("#ffffff22");
  const start = band.get("x")!;
  host.advance(800);
  expect(band.get("x")).toBeGreaterThan(start);
  expect(root.get("alpha")).toBe(1);
});

test("reduced motion turns a shimmer into a pulse; none holds still", async () => {
  const { root, host } = await mount(() => <Skeleton animation="shimmer" width={400} height={200} />);
  host.setReducedMotion(true);
  expect(root.children).toHaveLength(0);
  host.advance(1000);
  expect(root.get("alpha")).toBeLessThan(1);

  const still = await mount(() => <Skeleton animation="none" width={10} height={10} />);
  expect(still.host.frameListeners).toBe(0);
});

test("a focusable placeholder takes focus in a list and is announced as loading", async () => {
  const onFocusChange = vi.fn();
  const { root, host } = await mount(() => (
    <List autofocus>
      <Skeleton focusable width={200} height={300} onFocusChange={onFocusChange} />
      <Skeleton focusable label="Loading poster" width={200} height={300} />
    </List>
  ));
  await Promise.resolve();
  expect(host.focused()).toBe(root.children[0]);
  expect(host.focused()!.label).toBe("Loading");
  host.key("right");
  expect(host.focused()!.label).toBe("Loading poster");
  expect(onFocusChange).toHaveBeenLastCalledWith(false);
});
