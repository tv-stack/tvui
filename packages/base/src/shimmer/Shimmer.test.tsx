import { expect, test } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { Shimmer } from "./Shimmer";

test("the text sits under a band of clipped highlight copies that sweeps across it", async () => {
  const { root, host } = await mount(() => (
    <Shimmer fontSize={20} lineHeight={30} color="#a3a3a3ff" highlightColor="#ffffffff">
      Thinking…
    </Shimmer>
  ));
  // The test adapter measures half the font size per character: 9 characters at 20 are 90 wide.
  expect(root.get("width")).toBe(90);
  expect(root.get("height")).toBe(30);
  const [text, ...layers] = root.children;
  expect(text!.text).toBe("Thinking…");
  expect(text!.props.color).toBe("#a3a3a3ff");
  expect(layers).toHaveLength(3);
  const outer = layers[0]!;
  expect(outer.get("clip")).toBe(true);
  expect(outer.children[0]!.props.color).toBe("#ffffffff");
  // Each copy lines up with the text beneath it.
  host.advance(1000);
  expect(outer.children[0]!.props.x).toBe(-outer.get("x")!);
  expect(outer.get("x")).toBeGreaterThan(-54);
});

test("width wraps it; reduced motion leaves plain text", async () => {
  const { root, host } = await mount(() => (
    <Shimmer fontSize={20} lineHeight={30} width={100}>
      Generating subtitles for this episode
    </Shimmer>
  ));
  expect(root.get("width")).toBe(100);
  expect(root.get("height")).toBe(120);
  host.setReducedMotion(true);
  expect(root.children).toHaveLength(1);
  expect(host.frameListeners).toBe(0);
});

test("once sweeps a single time; speak speaks the text", async () => {
  const { host } = await mount(() => (
    <Shimmer once speak fontSize={20}>
      Saving
    </Shimmer>
  ));
  expect(host.spoken).toEqual(["Saving"]);
  host.advance(2100);
  expect(host.frameListeners).toBe(0);
});
