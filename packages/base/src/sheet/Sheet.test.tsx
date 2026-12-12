import { describe, expect, test, vi } from "vitest";
import { createSignal, flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Box, Button } from "../index";
import { Sheet } from "./index";

const settle = async () => {
  for (let i = 0; i < 4; i++) {
    await Promise.resolve();
    flush();
  }
};

describe("Sheet", () => {
  test("fills its edge: right by default, left, top and bottom", async () => {
    const [side, setSide] = createSignal<"left" | "right" | "top" | "bottom">("right");
    const { host } = await mount(() => (
      <Box>
        <Sheet defaultOpen side={side()} size={500}>
          <Button label="Item" width={100} height={50} />
        </Sheet>
      </Box>
    ));
    await settle();
    const panel = () => host.overlays[1]!;
    expect([panel().props.x, panel().props.y, panel().props.width, panel().props.height]).toEqual([1420, 0, 500, 1080]);
    expect(host.focused()?.label).toBe("Item");
    setSide("bottom");
    flush();
    expect([panel().props.x, panel().props.y, panel().props.width, panel().props.height]).toEqual([0, 580, 1920, 500]);
    setSide("left");
    flush();
    expect(panel().props.x).toBe(0);
  });

  test("slides in from its edge with a motion; Back closes it", async () => {
    vi.useFakeTimers();
    try {
      const onOpenChange = vi.fn();
      const { host } = await mount(() => (
        <Sheet defaultOpen side="left" size={400} motion={{ duration: 200 }} onOpenChange={onOpenChange}>
          <Button label="Item" width={100} height={50} />
        </Sheet>
      ));
      // Opened from the start: already in place.
      const scope = host.overlays[1]!.children[0]!;
      expect(scope.get("x")).toBe(0);
      await vi.advanceTimersByTimeAsync(1);
      host.keyDown("Escape");
      expect(onOpenChange).toHaveBeenCalledWith(false, "back");
      expect(scope.get("x")).toBe(-400);
    } finally {
      vi.useRealTimers();
    }
  });
});
