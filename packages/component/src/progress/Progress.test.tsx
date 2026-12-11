import { expect, test } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { darkTheme, lightTheme, ThemeProvider } from "../theme";
import { Progress, ProgressCircle } from "./Progress";

const c = darkTheme.colors;

test("a labelled bar with its value: theme track, indicator and type", async () => {
  const { root } = await mount(() => <Progress label="Downloading" value={45} showValue />);
  const [header, bar] = root.children;
  expect(header!.children.map((t) => t.text)).toEqual(["Downloading", "45%"]);
  expect(header!.children[1]!.props.color).toBe(c.mutedForeground);
  const track = bar!.children[0]!;
  expect(track.get("color")).toBe(c.secondary);
  expect(track.get("height")).toBe(10);
  expect(track.get("width")).toBe(640);
  const fill = track.children[0]!;
  expect(fill.get("color")).toBe(c.primary);
  expect(fill.get("width")).toBeCloseTo(288);
  expect(fill.props.transition).toEqual({ width: { duration: darkTheme.motion.duration, easing: darkTheme.motion.easing } });
});

test("sizes, color, valueText and no header without a label", async () => {
  const { root } = await mount(() => <Progress value={3} max={10} size="lg" color="#22c55eff" width={300} />);
  expect(root.children).toHaveLength(1);
  const track = root.children[0]!.children[0]!;
  expect(track.get("height")).toBe(16);
  expect(track.children[0]!.get("color")).toBe("#22c55eff");
  const labelled = await mount(() => <Progress label="Installing" value={3} max={10} showValue valueText={(v) => `${v} of 10`} />);
  expect(labelled.root.children[0]!.children[1]!.text).toBe("3 of 10");
});

test("the theme's motion.reduced makes an indeterminate bar pulse in place", async () => {
  const theme = { ...lightTheme, motion: { ...lightTheme.motion, reduced: true } };
  const { root, host } = await mount(() => (
    <ThemeProvider theme={theme}>
      <Progress indeterminate width={400} />
    </ThemeProvider>
  ));
  host.advance(500);
  const fill = root.children[0]!.children[0]!.children[0]!;
  expect(fill.get("x")).toBe(0);
  expect(fill.get("width")).toBe(400);
  expect(fill.props.transition).toBeUndefined();
});

test("ProgressCircle shows the value in the middle", async () => {
  const { root } = await mount(() => <ProgressCircle value={75} showValue size="lg" />);
  const ring = root.children[0]!;
  expect(ring.get("width")).toBe(120);
  const middle = ring.children.at(-1)!;
  expect(middle.children[0]!.text).toBe("75%");
  expect(ring.children[0]!.children[0]!.get("color")).toBe(c.secondary);
  expect(ring.children[0]!.children[1]!.get("color")).toBe(c.primary);
});
