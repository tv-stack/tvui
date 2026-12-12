import { expect, test, vi } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { Box, type ScrollBarFeature, type ScrollBarSlot } from "@tvui-kit/component";
import { SettingsList, cycle, type SettingsItem } from ".";

test("cycle wraps both ways", () => {
  expect(cycle(["a", "b", "c"], "c", 1)).toBe("a");
  expect(cycle(["a", "b", "c"], "a", -1)).toBe("c");
  expect(cycle(["a", "b"], "x", 1)).toBe("a");
});

test("toggle, choice and link rows; Back leaves", async () => {
  const onAutoplay = vi.fn();
  const onQuality = vi.fn();
  const onAccount = vi.fn();
  const onBack = vi.fn();
  const items: SettingsItem[] = [
    { kind: "toggle", id: "autoplay", label: "Autoplay", value: true, onChange: onAutoplay },
    { kind: "choice", id: "quality", label: "Quality", description: "Streaming quality", options: ["Auto", "High", "Low"], value: "Auto", onChange: onQuality },
    { kind: "link", id: "account", label: "Account", value: "alex@example.com", onPress: onAccount },
  ];
  const { host } = await mount(() => <SettingsList items={items} autofocus onBack={onBack} />);
  await Promise.resolve();
  expect(host.focused()!.label).toBe("Autoplay, on");
  host.key("enter");
  expect(onAutoplay).toHaveBeenCalledWith(false);
  host.key("down");
  expect(host.focused()!.label).toBe("Quality, Auto, 3 options");
  host.key("enter");
  expect(onQuality).toHaveBeenLastCalledWith("High");
  host.keyDown("ArrowLeft");
  expect(onQuality).toHaveBeenLastCalledWith("Low");
  host.key("down");
  expect(host.focused()!.label).toBe("Account, alex@example.com");
  host.key("enter");
  expect(onAccount).toHaveBeenCalledOnce();
  host.keyDown("Back");
  expect(onBack).toHaveBeenCalledOnce();
});

test("a scrollBar feature gets the list and its right edge", async () => {
  const slots: ScrollBarSlot[] = [];
  const feature: ScrollBarFeature = (slot) => (slots.push(slot), <Box width={1} height={1} />);
  const { root } = await mount(() => (
    <SettingsList x={64} height={600} items={[{ kind: "link", id: "a", label: "A", onPress: () => {} }]} scrollBar={feature} />
  ));
  const slot = slots[0]!;
  expect(slot.target()).toBe(root.find((n) => n.kind === "list"));
  expect([root.props.x, slot.orientation, slot.width, slot.height]).toEqual([64, "vertical", 1200, 600]);
});
