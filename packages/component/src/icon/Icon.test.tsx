import { expect, test } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { heart } from "@tvui-kit/core/icons";
import { darkTheme, lightTheme, ThemeProvider } from "../theme";
import { Icon } from "./Icon";

test("theme foreground at md by default; sizes, tones and color", async () => {
  const { root } = await mount(() => <Icon icon={heart} />);
  expect(root.props.width).toBe(32);
  expect(root.props.color).toBe(darkTheme.colors.foreground);
  const { root: lg } = await mount(() => <Icon icon={heart} size="lg" tone="danger" />);
  expect(lg.props.width).toBe(48);
  expect(lg.props.color).toBe(darkTheme.colors.destructive);
  const { root: muted } = await mount(() => (
    <ThemeProvider theme={lightTheme}>
      <Icon icon={heart} size={20} tone="muted" />
    </ThemeProvider>
  ));
  expect(muted.props.width).toBe(20);
  expect(muted.props.color).toBe(lightTheme.colors.mutedForeground);
  const { root: own } = await mount(() => <Icon icon={heart} tone="success" color="#123456ff" />);
  expect(own.props.color).toBe("#123456ff");
});

test("an image source keeps its own colors unless told", async () => {
  const { root } = await mount(() => <Icon src="logo.png" />);
  expect(root.props.color).toBe("#ffffffff");
});
