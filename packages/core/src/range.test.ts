import { expect, test } from "vitest";
import {
  clamp,
  decimals,
  moveThumb,
  nearestThumb,
  normalizeSlider,
  pressRating,
  radioLabel,
  rangeKeySteps,
  ratingAt,
  ratingFill,
  ratingLabel,
  ratioToValue,
  repeatSteps,
  roundTo,
  sliderLabel,
  snapRating,
  snapToStep,
  stepBy,
  stepRating,
  stepThumb,
  thumbAtRatio,
  valueToRatio,
} from "./index";

test("clamp, decimals and roundTo", () => {
  expect(clamp(5, 0, 3)).toBe(3);
  expect(clamp(-1, 3, 0)).toBe(0);
  expect(decimals(0.25)).toBe(2);
  expect(decimals(5)).toBe(0);
  expect(decimals(1e-3)).toBe(3);
  expect(roundTo(0.1 + 0.2, 2)).toBe(0.3);
});

test("snapToStep snaps from min, keeps the range, and keeps an off-grid max reachable", () => {
  expect(snapToStep(7, { min: 0, max: 100, step: 5 })).toBe(5);
  expect(snapToStep(8, { min: 0, max: 100, step: 5 })).toBe(10);
  expect(snapToStep(0.30000000000000004, { min: 0, max: 1, step: 0.1 })).toBe(0.3);
  expect(snapToStep(3, { min: 1, max: 10, step: 2 })).toBe(3);
  expect(snapToStep(9.9, { min: 0, max: 10, step: 3 })).toBe(10);
  expect(snapToStep(200, { min: 0, max: 100 })).toBe(100);
  expect(snapToStep(2.345, { min: 0, max: 10, step: 0 })).toBe(2.345);
});

test("stepBy moves on the grid, from off-grid values to the next step, and stops at the ends", () => {
  const r = { min: 0, max: 100, step: 5 };
  expect(stepBy(50, 1, r)).toBe(55);
  expect(stepBy(52, 1, r)).toBe(55);
  expect(stepBy(52, -1, r)).toBe(50);
  expect(stepBy(98, 1, r)).toBe(100);
  expect(stepBy(0, -1, r)).toBe(0);
  expect(stepBy(0.2, 1, { min: 0, max: 1, step: 0.1 })).toBe(0.3);
  expect(stepBy(9, 1, { min: 0, max: 10, step: 3 })).toBe(10);
});

test("valueToRatio and ratioToValue, linear and log", () => {
  const r = { min: 0, max: 200, step: 1 };
  expect(valueToRatio(50, r)).toBe(0.25);
  expect(ratioToValue(0.25, r)).toBe(50);
  const log = { min: 1, max: 1000, step: 1 };
  expect(valueToRatio(10, log, "log")).toBeCloseTo(1 / 3);
  expect(ratioToValue(0.5, log, "log")).toBe(32);
  expect(valueToRatio(5, { min: 5, max: 5 })).toBe(0);
});

test("rangeKeySteps: arrows along the orientation, pages, Home and End; across is left alone", () => {
  expect(rangeKeySteps("ArrowRight", "horizontal")).toEqual({ steps: 1 });
  expect(rangeKeySteps("ArrowUp", "horizontal")).toBeNull();
  expect(rangeKeySteps("ArrowUp", "vertical")).toEqual({ steps: 1 });
  expect(rangeKeySteps("PageDown", "vertical", 4)).toEqual({ steps: -4 });
  expect(rangeKeySteps("End", "horizontal")).toEqual({ to: "max" });
  expect(repeatSteps(0)).toBe(1);
  expect(repeatSteps(10)).toBe(2);
  expect(repeatSteps(100, 10)).toBe(10);
});

test("a range slider's thumbs stay in order and apart", () => {
  const r = { min: 0, max: 100, step: 1, minGap: 10 };
  expect(normalizeSlider([80, 20], r)).toEqual([20, 80]);
  expect(normalizeSlider([50, 52], r)).toEqual([50, 60]);
  expect(moveThumb([20, 80], 0, 95, r)).toEqual([70, 80]);
  expect(moveThumb([20, 80], 1, 5, r)).toEqual([20, 30]);
  expect(stepThumb([20, 80], 1, 1, r)).toEqual([20, 81]);
  expect(stepThumb(40, 0, -1, r)).toBe(39);
  expect(nearestThumb([20, 80], 0.3, r)).toBe(0);
  expect(nearestThumb([20, 80], 0.7, r)).toBe(1);
  expect(nearestThumb([50, 50], 0.6, { min: 0, max: 100 })).toBe(1);
  expect(thumbAtRatio([20, 80], 1, 0.9, r)).toEqual([20, 90]);
});

test("slider and radio labels", () => {
  expect(sliderLabel("Volume", { value: 40 })).toBe("Volume, slider, 40");
  expect(sliderLabel("Price", { value: [20, 80], format: (v) => `$${v}`, active: 1 })).toBe("Price, range slider, $20 to $80, adjusting maximum");
  expect(sliderLabel(undefined, { value: 3, disabled: true })).toBe("slider, 3, disabled");
  expect(radioLabel("Wi-Fi", { checked: true, index: 0, count: 3 })).toBe("Wi-Fi, radio button, selected, 1 of 3");
  expect(radioLabel("Ethernet", { checked: false, disabled: true, description: "Not connected" })).toBe(
    "Ethernet, radio button, not selected, disabled, Not connected",
  );
  expect(radioLabel(undefined, { checked: true })).toBeUndefined();
});

test("ratings snap, step, follow the pointer, clear on a second press, and fill by halves", () => {
  expect(snapRating(3.3, {})).toBe(3);
  expect(snapRating(3.3, { half: true })).toBe(3.5);
  expect(snapRating(9, { count: 5 })).toBe(5);
  expect(stepRating(3, 1, { half: true })).toBe(3.5);
  expect(stepRating(0, -1, {})).toBe(0);
  expect(ratingAt(150, 500, {})).toBe(2);
  expect(ratingAt(120, 500, { half: true })).toBe(1.5);
  expect(ratingAt(-5, 500, {})).toBe(0);
  expect(ratingAt(600, 500, { count: 10 })).toBe(10);
  expect(pressRating(3, 3)).toBe(0);
  expect(pressRating(3, 3, false)).toBe(3);
  expect(pressRating(3, 4)).toBe(4);
  expect([0, 1, 2, 3].map((i) => ratingFill(2.5, i))).toEqual([1, 1, 0.5, 0]);
  expect(ratingLabel("Your rating", 3.5)).toBe("Your rating, 3.5 of 5 stars");
  expect(ratingLabel("Score", 0, 10, "points", true)).toBe("Score, not rated, 10 points, read only");
});
