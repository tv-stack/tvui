import { expect, test } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { darkTheme } from "../theme";
import { Shimmer } from "./Shimmer";

test("muted text swept by the foreground color, in the theme's type", async () => {
  const { root } = await mount(() => <Shimmer size="lg">Thinking…</Shimmer>);
  const [text, layer] = root.children;
  expect(text!.props.color).toBe(darkTheme.colors.mutedForeground);
  expect(text!.props.fontSize).toBe(darkTheme.typography.lg.fontSize);
  expect(root.get("height")).toBe(darkTheme.typography.lg.lineHeight);
  expect(layer!.children[0]!.props.color).toBe(darkTheme.colors.foreground);
});
