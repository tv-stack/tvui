import { expect, test } from "vitest";
import { DRAG_THRESHOLD, INERTIA_TIME, dragAxis, dragOffset, inertiaDistance, inertiaDone, isDrag, releaseVelocity, snapScroll } from ".";

const m = (offset: number) => ({ content: 2000, viewport: 1000, offset });

test("a press is a drag once it moves past the threshold, along the axis it moved most", () => {
  expect(DRAG_THRESHOLD).toBe(6);
  expect(isDrag(6, 0)).toBe(false);
  expect(isDrag(4, 4)).toBe(false);
  expect(isDrag(5, 5)).toBe(true);
  expect(isDrag(0, -7)).toBe(true);
  expect(dragAxis(10, 3)).toBe("horizontal");
  expect(dragAxis(-3, -10)).toBe("vertical");
});

test("a drag follows the pointer 1:1 and waits at an end for it to come back", () => {
  expect(dragOffset(m(300), -100)).toBe(400);
  expect(dragOffset(m(300), 100)).toBe(200);
  expect(dragOffset(m(300), 500)).toBe(0);
  expect(dragOffset(m(300), -900)).toBe(1000);
  // A list the remote left past its end is not pulled back.
  expect(dragOffset(m(1100), -50)).toBe(1100);
  expect(dragOffset(m(1100), 50)).toBe(1050);
});

test("the release velocity reads the last 100 ms", () => {
  expect(releaseVelocity([])).toBe(0);
  expect(releaseVelocity([{ time: 0, at: 0 }])).toBe(0);
  const samples = [
    { time: 0, at: 0 },
    { time: 50, at: 500 },
    { time: 100, at: 520 },
    { time: 150, at: 570 },
  ];
  // From 50 ms (the oldest within 100 ms of 150) to 150 ms: 70 px in 100 ms.
  expect(releaseVelocity(samples)).toBeCloseTo(0.7);
  // A pointer that rested before it let go flings nothing.
  expect(releaseVelocity([...samples, { time: 400, at: 570 }])).toBe(0);
});

test("inertia decays exponentially, travels velocity times tau in all, and stops when slow", () => {
  expect(inertiaDistance(2, 0)).toBe(0);
  expect(inertiaDistance(2, INERTIA_TIME)).toBeCloseTo(2 * INERTIA_TIME * (1 - Math.exp(-1)));
  expect(inertiaDistance(2, 1e6)).toBeCloseTo(2 * INERTIA_TIME);
  expect(inertiaDistance(-1, 1e6)).toBeCloseTo(-INERTIA_TIME);
  expect(inertiaDone(2, 0)).toBe(false);
  // 2 px/ms falls under 0.02 after tau * ln(100), about 1.5 s.
  expect(inertiaDone(2, INERTIA_TIME * Math.log(100) - 10)).toBe(false);
  expect(inertiaDone(2, INERTIA_TIME * Math.log(100) + 10)).toBe(true);
});

test("snap settles on the item start nearest to where inertia would carry the list, within the room", () => {
  const starts = [0, 400, 800, 1200, 1600];
  expect(snapScroll(m(380), starts, 0)).toBe(400);
  // 1 px/ms carries it 325 further: 705 is nearest 800.
  expect(snapScroll(m(380), starts, 1)).toBe(800);
  // Past the room, starts are kept to it: 1200 and 1600 become 1000.
  expect(snapScroll(m(900), starts, 2)).toBe(1000);
  expect(snapScroll(m(100), [], -1)).toBe(0);
});
