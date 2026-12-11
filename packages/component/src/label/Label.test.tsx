import { expect, test } from "vitest";
import { withAlpha } from "@tvui-kit/core";
import { mount } from "@tvui-kit/adapter-test";
import { darkTheme } from "../theme";
import { Label } from "./Label";

test("theme type and colors", async () => {
  const { root } = await mount(() => (
    <Label required secondary="(optional)" highlight="Em" size="lg">
      Email
    </Label>
  ));
  const [hl, rest, mark, secondary] = root.children[0]!.children;
  expect(hl!.get("color")).toBe(withAlpha(darkTheme.colors.ring, 0.45));
  expect(rest!.props.fontSize).toBe(darkTheme.typography.lg.fontSize);
  expect(rest!.props.color).toBe(darkTheme.colors.foreground);
  expect(mark!.props.color).toBe(darkTheme.colors.destructive);
  expect(secondary!.props.color).toBe(darkTheme.colors.mutedForeground);
});

test("muted", async () => {
  const { root } = await mount(() => <Label muted>Caption</Label>);
  expect(root.find((n) => n.kind === "text")!.props.color).toBe(darkTheme.colors.mutedForeground);
});
