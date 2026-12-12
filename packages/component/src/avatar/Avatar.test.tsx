import { expect, test } from "vitest";
import { avatarColors } from "@tvui-kit/core";
import { mount } from "@tvui-kit/adapter-test";
import { darkTheme, lightTheme, ThemeProvider } from "../theme";
import { Avatar, AvatarGroup } from "./Avatar";

test("sizes, theme font and outline; colors follow the theme's darkness", async () => {
  const { root } = await mount(() => <Avatar name="Ada Lovelace" size="lg" />);
  expect(root.get("width")).toBe(144);
  expect(root.get("border")).toEqual({ width: 2, color: darkTheme.colors.border });
  expect(root.get("color")).toBe(avatarColors("Ada Lovelace", true).background);
  expect(root.find((n) => n.kind === "text")!.props.fontFamily).toBe(darkTheme.typography.fontFamily);
  const { root: light } = await mount(() => (
    <ThemeProvider theme={lightTheme}>
      <Avatar name="Ada Lovelace" />
    </ThemeProvider>
  ));
  expect(light.get("width")).toBe(96);
  expect(light.get("color")).toBe(avatarColors("Ada Lovelace", false).background);
});

test("a theme with numeric colors (0xrrggbbaa, as a build may write them) picks the same scheme", async () => {
  const numeric = { ...lightTheme, colors: { ...lightTheme.colors, background: 0xffffffff as unknown as `#${string}` } };
  const { root } = await mount(() => (
    <ThemeProvider theme={numeric}>
      <Avatar name="Ada Lovelace" />
    </ThemeProvider>
  ));
  expect(root.get("color")).toBe(avatarColors("Ada Lovelace", false).background);
});

test("no name: a person icon on muted", async () => {
  const { root, host } = await mount(() => <Avatar size="sm" />);
  expect(root.get("color")).toBe(darkTheme.colors.muted);
  expect(host.images[0]!.props.svg).toBe(true);
  expect(host.images[0]!.props.width).toBe(32);
});

test("a group rings its avatars in the background color; +n on muted", async () => {
  const items = [{ name: "Ada" }, { name: "Grace" }, { name: "Alan" }];
  const { root } = await mount(() => <AvatarGroup items={items} limit={2} size="sm" />);
  expect(root.children[0]!.get("color")).toBe(darkTheme.colors.background);
  const more = root.children[2]!;
  expect(more.find((n) => n.text === "+1")).toBeDefined();
  expect(more.find((n) => n.get("color") === darkTheme.colors.muted)).toBeDefined();
});
