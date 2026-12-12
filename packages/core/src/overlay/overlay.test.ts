import { describe, expect, test, vi } from "vitest";
import { centerRect, disclosureState, placeAnchored, sheetRect, tooltipDelay, TOOLTIP_DELAY } from "./index";

const stage = { x: 0, y: 0, width: 1920, height: 1080 };
const trigger = { x: 800, y: 500, width: 200, height: 60 };

describe("placeAnchored", () => {
  test("below the anchor, centered, offset away", () => {
    expect(placeAnchored({ anchor: trigger, size: { width: 400, height: 200 }, offset: 12, boundary: stage })).toEqual({
      x: 700,
      y: 572,
      side: "bottom",
      arrow: 200,
    });
  });

  test("each side and alignment", () => {
    const size = { width: 100, height: 40 };
    const at = (side: "top" | "bottom" | "left" | "right", align: "start" | "center" | "end") =>
      placeAnchored({ anchor: trigger, size, side, align, boundary: stage });
    expect(at("top", "start")).toMatchObject({ x: 800, y: 460, side: "top" });
    expect(at("top", "end")).toMatchObject({ x: 900, y: 460 });
    expect(at("left", "center")).toMatchObject({ x: 700, y: 510, side: "left" });
    expect(at("right", "start")).toMatchObject({ x: 1000, y: 500, side: "right" });
    expect(at("right", "end")).toMatchObject({ x: 1000, y: 520 });
  });

  test("flips to the side with room, and stays inside the boundary", () => {
    const low = { x: 1800, y: 1000, width: 100, height: 60 };
    const p = placeAnchored({ anchor: low, size: { width: 400, height: 200 }, offset: 10, boundary: stage, margin: 24 });
    expect(p.side).toBe("top");
    expect(p.y).toBe(790);
    // Pushed left to keep the margin; the arrow still points at the anchor's center.
    expect(p.x).toBe(1920 - 24 - 400);
    expect(p.arrow).toBe(1850 - p.x);
  });

  test("no flip when asked, or when the other side has less room", () => {
    const low = { x: 100, y: 1000, width: 100, height: 60 };
    expect(placeAnchored({ anchor: low, size: { width: 100, height: 300 }, boundary: stage, flip: false }).side).toBe("bottom");
    const tall = { x: 100, y: 20, width: 100, height: 900 };
    expect(placeAnchored({ anchor: tall, size: { width: 100, height: 300 }, boundary: stage }).side).toBe("bottom");
  });

  test("a point anchor (a right click) and a pane boundary", () => {
    const pane = { x: 0, y: 0, width: 600, height: 1080 };
    const p = placeAnchored({ anchor: { x: 550, y: 300, width: 0, height: 0 }, size: { width: 200, height: 100 }, align: "start", boundary: pane });
    expect(p).toMatchObject({ x: 400, y: 300 });
  });
});

describe("centerRect and sheetRect", () => {
  test("a dialog is centered and capped to the stage less the margin", () => {
    expect(centerRect({ width: 800, height: 400 }, { width: 1920, height: 1080 })).toEqual({ x: 560, y: 340, width: 800, height: 400 });
    expect(centerRect({ width: 3000, height: 2000 }, { width: 1920, height: 1080 }, 48)).toEqual({ x: 48, y: 48, width: 1824, height: 984 });
    expect(centerRect({ width: 800, height: 2000 }, { width: 1920, height: 1080 }, 48, 120)).toEqual({ x: 560, y: 120, width: 800, height: 912 });
  });

  test("a sheet fills its edge; hidden, it sits just past it", () => {
    const s = { width: 1920, height: 1080 };
    expect(sheetRect("right", 600, s)).toEqual({ x: 1320, y: 0, width: 600, height: 1080 });
    expect(sheetRect("right", 600, s, true)).toMatchObject({ x: 1920 });
    expect(sheetRect("left", 600, s, true)).toMatchObject({ x: -600 });
    expect(sheetRect("bottom", 400, s)).toEqual({ x: 0, y: 680, width: 1920, height: 400 });
    expect(sheetRect("top", 400, s, true)).toMatchObject({ y: -400 });
    expect(sheetRect("top", 5000, s)).toMatchObject({ height: 1080 });
  });
});

describe("disclosureState", () => {
  test("uncontrolled: keeps its own state and reports why it closed", () => {
    let own = false;
    const onOpenChange = vi.fn();
    const d = disclosureState({ onOpenChange }, { get: () => own, set: (v) => (own = v) });
    d.set(true);
    expect(d.open()).toBe(true);
    d.set(true);
    d.set(false, "back");
    expect(own).toBe(false);
    expect(onOpenChange.mock.calls).toEqual([[true, undefined], [false, "back"]]);
  });

  test("controlled: only reports", () => {
    let own = false;
    const onOpenChange = vi.fn();
    const d = disclosureState({ open: true, onOpenChange }, { get: () => own, set: (v) => (own = v) });
    d.set(false, "outside");
    expect(d.open()).toBe(true);
    expect(own).toBe(false);
    expect(onOpenChange).toHaveBeenCalledWith(false, "outside");
  });
});

test("tooltipDelay skips the wait right after another tooltip closed", () => {
  expect(tooltipDelay(10_000, -Infinity)).toBe(TOOLTIP_DELAY);
  expect(tooltipDelay(10_000, 9_900)).toBe(0);
  expect(tooltipDelay(10_000, 9_000, 700, 300)).toBe(700);
});
