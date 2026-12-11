import { expect, test } from "vitest";
import {
  colorToNumber,
  colorToRgba,
  easingToCss,
  easingToFunction,
  isColor,
  isEasing,
  listStep,
  nextListIndex,
  numberToColor,
  stateLabel,
  toggleState,
} from "./index";

test("colors convert between #rrggbbaa, numbers and channels", () => {
  expect(isColor("#3b82f6ff")).toBe(true);
  expect(isColor("#3b82f6")).toBe(false);
  expect(colorToNumber("#3b82f6ff")).toBe(0x3b82f6ff);
  expect(numberToColor(0x3b82f6ff)).toBe("#3b82f6ff");
  expect(numberToColor(0x000000ff)).toBe("#000000ff");
  expect(numberToColor("#3B82F6FF")).toBe("#3b82f6ff");
  expect(colorToRgba("#ff000080")).toEqual([1, 0, 0, 128 / 255]);
  expect(() => colorToNumber("#fff" as `#${string}`)).toThrow(/8-digit/);
});

test("easings map to CSS and to functions", () => {
  expect(easingToCss("ease-out")).toBe("ease-out");
  expect(easingToCss([0.2, 0, 0, 1])).toBe("cubic-bezier(0.2, 0, 0, 1)");
  expect(isEasing("ease-in-out")).toBe(true);
  expect(isEasing("bounce")).toBe(false);
  expect(isEasing([0, 0, 1, 1])).toBe(true);
  const linear = easingToFunction("linear");
  expect(linear(0.3)).toBe(0.3);
  const easeOut = easingToFunction("ease-out");
  expect(easeOut(0)).toBe(0);
  expect(easeOut(1)).toBe(1);
  expect(easeOut(0.5)).toBeGreaterThan(0.5);
  expect(easingToFunction("ease-in")(0.5)).toBeLessThan(0.5);
});

test("toggleState is controlled by props.pressed, else keeps its own state", () => {
  let own = true;
  const changes: boolean[] = [];
  const props: { pressed?: boolean; onPressedChange: (v: boolean) => void } = { onPressedChange: (v) => changes.push(v) };
  const state = toggleState(props, { get: () => own, set: (v) => (own = v) });
  expect(state.pressed()).toBe(true);
  state.toggle();
  expect(state.pressed()).toBe(false);
  props.pressed = true;
  state.toggle();
  expect(state.pressed()).toBe(true);
  expect(own).toBe(false);
  expect(changes).toEqual([false, false]);
});

test("list moves skip disabled items, stop at the ends and wrap on request", () => {
  expect(listStep("horizontal", "right")).toBe(1);
  expect(listStep("horizontal", "up")).toBe(0);
  expect(listStep("vertical", "up")).toBe(-1);
  const enabled = (i: number) => i !== 1;
  expect(nextListIndex({ count: 3, from: 0, step: 1, enabled })).toBe(2);
  expect(nextListIndex({ count: 3, from: 2, step: 1 })).toBeNull();
  expect(nextListIndex({ count: 3, from: 2, step: 1, wrap: true })).toBe(0);
  expect(nextListIndex({ count: 3, from: 0, step: -1, wrap: true, enabled })).toBe(2);
  expect(nextListIndex({ count: 2, from: 0, step: 1, wrap: true, enabled: (i) => i === 0 })).toBeNull();
  expect(nextListIndex({ count: 3, from: -1, step: 1 })).toBe(0);
});

test("state labels", () => {
  expect(stateLabel("Autoplay", true)).toBe("Autoplay, on");
  expect(stateLabel("HDR", false, "checked")).toBe("HDR, not checked");
  expect(stateLabel(undefined, true)).toBeUndefined();
});
