import { expect, test } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { Spinner } from "./Spinner";

test("a ring spinner lights one dot at a time, moving with the clock", async () => {
  const { root, host, dispose } = await mount(() => <Spinner size={60} count={6} dot={{ color: "#ffffffff" }} />);
  const dots = root.children[0]!.children.map((d) => d.children[0]!);
  expect(dots).toHaveLength(6);
  expect(dots[0]!.get("color")).toBe("#ffffffff");
  expect(dots[0]!.get("width")).toBe(10);
  const lead = () => dots.findIndex((d) => d.get("alpha") === 1);
  expect(lead()).toBe(0);
  host.advance(1000 / 6 + 1);
  expect(lead()).toBe(1);
  dispose();
  expect(host.frameListeners).toBe(0);
});

test("a dots spinner is a row of three", async () => {
  const { root } = await mount(() => <Spinner shape="dots" size={20} />);
  const row = root.children[0]!;
  expect(row.get("direction")).toBe("row");
  expect(row.children).toHaveLength(3);
  expect(row.children[0]!.get("width")).toBe(10);
});

test("reduced motion pulses every dot together; animated={false} stops the clock", async () => {
  const { root, host } = await mount(() => <Spinner count={4} />);
  host.setReducedMotion(true);
  host.advance(250);
  const alphas = root.children[0]!.children.map((d) => d.children[0]!.get("alpha"));
  expect(new Set(alphas).size).toBe(1);

  const still = await mount(() => <Spinner animated={false} />);
  expect(still.host.frameListeners).toBe(0);
});

test("speak speaks the label when it appears", async () => {
  const { host } = await mount(() => <Spinner label="Loading channels" speak />);
  expect(host.spoken).toEqual(["Loading channels"]);
  const quiet = await mount(() => <Spinner label="Loading channels" />);
  expect(quiet.host.spoken).toEqual([]);
});
