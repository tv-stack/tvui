import { expect, test } from "vitest";
import {
  indeterminateSegment,
  loopPhase,
  progressFraction,
  progressLabel,
  progressMilestone,
  progressPercent,
  progressSegments,
  pulse,
  ringPoints,
  spinnerAlpha,
  sweepBand,
} from "./index";

test("progressFraction clamps to the range and treats bad input as 0", () => {
  expect(progressFraction(45)).toBe(0.45);
  expect(progressFraction(5, { min: 0, max: 10 })).toBe(0.5);
  expect(progressFraction(15, { min: 10, max: 20 })).toBe(0.5);
  expect(progressFraction(-3)).toBe(0);
  expect(progressFraction(140)).toBe(1);
  expect(progressFraction(undefined)).toBe(0);
  expect(progressFraction(Number.NaN)).toBe(0);
  expect(progressFraction(5, { min: 10, max: 10 })).toBe(0);
  expect(progressPercent(0.456)).toBe(46);
  expect(progressPercent(2)).toBe(100);
});

test("progressSegments fills equal steps in order", () => {
  expect(progressSegments(0.5, 4)).toEqual([1, 1, 0, 0]);
  expect(progressSegments(0.6, 4).map((s) => Math.round(s * 100) / 100)).toEqual([1, 1, 0.4, 0]);
  expect(progressSegments(1, 3)).toEqual([1, 1, 1]);
  expect(progressSegments(0.5, 0)).toEqual([0.5]);
});

test("indeterminateSegment enters at the left, stays inside the track and leaves at the right", () => {
  expect(indeterminateSegment(0, 1000)).toEqual({ x: 0, width: 0 });
  const middle = indeterminateSegment(0.5, 1000);
  expect(middle.width).toBeCloseTo(400);
  expect(middle.x).toBeCloseTo(300);
  for (let p = 0; p < 1; p += 0.05) {
    const s = indeterminateSegment(p, 1000);
    expect(s.x).toBeGreaterThanOrEqual(0);
    expect(s.x + s.width).toBeLessThanOrEqual(1000 + 1e-9);
  }
  expect(indeterminateSegment(0.999, 1000).width).toBeLessThan(5);
});

test("progressLabel reads the label and the value", () => {
  expect(progressLabel("Downloading", { fraction: 0.45 })).toBe("Downloading, 45 percent");
  expect(progressLabel("Installing", { fraction: 0.3, valueText: "3 of 10 files" })).toBe("Installing, 3 of 10 files");
  expect(progressLabel("Loading", { fraction: 0.3, indeterminate: true })).toBe("Loading, busy");
  expect(progressLabel(undefined, { fraction: 1 })).toBe("100 percent");
});

test("progressMilestone reports each step crossed, and the end once", () => {
  expect(progressMilestone(0.2, 0.3, 0.25)).toBe(0.25);
  expect(progressMilestone(0.26, 0.4, 0.25)).toBeNull();
  expect(progressMilestone(0.4, 0.8, 0.25)).toBe(0.75);
  expect(progressMilestone(0.9, 1, 0.25)).toBe(1);
  expect(progressMilestone(1, 1, 0.25)).toBeNull();
  expect(progressMilestone(0.6, 0.3, 0.25)).toBeNull();
  expect(progressMilestone(0.1, 0.2, 0)).toBeNull();
  expect(progressMilestone(0.1, 1, 0)).toBe(1);
});

test("loopPhase repeats every period, in step with the clock, or stops after one cycle", () => {
  expect(loopPhase(0, { period: 1000 })).toBe(0);
  expect(loopPhase(250, { period: 1000 })).toBe(0.25);
  expect(loopPhase(1250, { period: 1000 })).toBe(0.25);
  expect(loopPhase(1250, { period: 1000, start: 1000 })).toBe(0.25);
  expect(loopPhase(500, { period: 1000, start: 1000 })).toBe(0);
  expect(loopPhase(1500, { period: 1000, once: true })).toBe(1);
  expect(loopPhase(10, { period: 0 })).toBe(0);
});

test("pulse breathes between max and min", () => {
  expect(pulse(0)).toBe(1);
  expect(pulse(0.5)).toBeCloseTo(0.5);
  expect(pulse(0.25, 0.2, 0.8)).toBeCloseTo(0.5);
});

test("ringPoints places dots clockwise from the top, inside the square", () => {
  const points = ringPoints(4, 100, 20);
  expect(points).toEqual([
    { x: 40, y: 0 },
    { x: 80, y: 40 },
    { x: 40, y: 80 },
    { x: 0, y: 40 },
  ]);
});

test("spinnerAlpha lights the lead dot and fades the ones behind it", () => {
  expect([0, 1, 2, 3].map((i) => spinnerAlpha(i, 4, 0))).toEqual([1, 0.2, 0.467, 0.733]);
  expect([0, 1, 2, 3].map((i) => spinnerAlpha(i, 4, 0.3))).toEqual([0.733, 1, 0.2, 0.467]);
});

test("sweepBand travels from before the left edge to past the right one", () => {
  expect(sweepBand(0, 300, 30)).toEqual({ x: -60, width: 60 });
  expect(sweepBand(1, 300, 30)).toEqual({ x: 300, width: 60 });
  expect(sweepBand(0, 300, 30, true)).toEqual({ x: 300, width: 60 });
});
