import { expect, test } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { check } from "@tvui-kit/core/icons";
import { Box } from "@tvui-kit/base";
import { darkTheme } from "../theme";
import { Icon } from "../icon";
import { Badge } from "./Badge";

test("danger by default, ringed in the background color, with the theme's motion", async () => {
  const { root } = await mount(() => (
    <Badge count={3}>
      <Box width={64} height={64} />
    </Badge>
  ));
  const pill = root.children[1]!;
  expect(pill.get("color")).toBe(darkTheme.colors.destructive);
  expect(pill.get("border")).toEqual({ width: 3, color: darkTheme.colors.background });
  expect(pill.get("height")).toBe(32);
  expect(pill.find((n) => n.kind === "text")!.props.color).toBe(darkTheme.colors.destructiveForeground);
  expect(pill.props.transition.scale).toEqual({ duration: darkTheme.motion.duration, easing: darkTheme.motion.easing });
});

test("tones, sizes, a dot half the height, an icon", async () => {
  const { root } = await mount(() => <Badge dot tone="success" size="lg" />);
  expect(root.get("width")).toBe(20);
  expect(root.children[0]!.get("color")).toBe("#16a34aff");
  const { root: icon, host } = await mount(() => <Badge icon={<Icon icon={check} size={14} color="#fafafaff" />} tone="info" size="sm" />);
  expect(icon.get("width")).toBe(24);
  expect(icon.children[0]!.get("color")).toBe("#2563ebff");
  expect(host.images[0]!.props.color).toBe("#fafafaff");
});
