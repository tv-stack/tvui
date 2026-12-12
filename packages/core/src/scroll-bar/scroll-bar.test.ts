import { describe, expect, test } from "vitest";
import {
  canScroll,
  clampScroll,
  dragScroll,
  maxScroll,
  metricsChanged,
  pageScroll,
  revealScroll,
  scrollBarVisible,
  scrollFraction,
  smoothScrollAt,
  thumbGeometry,
  trackPressDirection,
  wheelAlong,
  wheelKind,
  wheelPixels,
  wheelScroll,
} from ".";

// A page three viewports long: 3240 of content in a 1080 viewport.
const page = { content: 3240, viewport: 1080, offset: 0 };

describe("scroll room", () => {
  test("is what does not fit, and never negative", () => {
    expect(maxScroll(page)).toBe(2160);
    expect(maxScroll({ content: 500, viewport: 1080, offset: 0 })).toBe(0);
    expect(canScroll(page)).toBe(true);
    expect(canScroll({ content: 1080.4, viewport: 1080, offset: 0 })).toBe(false);
  });

  test("offsets clamp to it, and the fraction follows the offset", () => {
    expect(clampScroll(page, -40)).toBe(0);
    expect(clampScroll(page, 5000)).toBe(2160);
    expect(scrollFraction({ ...page, offset: 1080 })).toBe(0.5);
    expect(scrollFraction({ ...page, offset: 9999 })).toBe(1);
    expect(scrollFraction({ content: 10, viewport: 100, offset: 5 })).toBe(0);
  });
});

describe("thumb", () => {
  test("is as long as the share that shows, and moves with the offset", () => {
    expect(thumbGeometry(page, 900)).toEqual({ start: 0, length: 300 });
    expect(thumbGeometry({ ...page, offset: 1080 }, 900)).toEqual({ start: 300, length: 300 });
    expect(thumbGeometry({ ...page, offset: 2160 }, 900)).toEqual({ start: 600, length: 300 });
  });

  test("keeps a minimum length, but never outgrows the track", () => {
    const long = { content: 100000, viewport: 1000, offset: 99000 };
    expect(thumbGeometry(long, 500, 48)).toEqual({ start: 452, length: 48 });
    expect(thumbGeometry(long, 30, 48)).toEqual({ start: 0, length: 30 });
    expect(thumbGeometry({ content: 500, viewport: 1080, offset: 0 }, 400)).toEqual({ start: 0, length: 400 });
    expect(thumbGeometry(page, 0)).toEqual({ start: 0, length: 0 });
  });
});

describe("drag", () => {
  test("moves the content by the scroll room over the thumb's room", () => {
    // Thumb 300 on a 900 track: 600 of thumb room for 2160 of scroll room.
    expect(dragScroll(page, 0, 300, 900)).toBe(1080);
    expect(dragScroll(page, 1080, -150, 900)).toBe(540);
  });

  test("clamps at both ends", () => {
    expect(dragScroll(page, 0, -100, 900)).toBe(0);
    expect(dragScroll(page, 0, 10000, 900)).toBe(2160);
  });

  test("with a minimum thumb, uses the room the long thumb leaves", () => {
    const long = { content: 100000, viewport: 1000, offset: 0 };
    // Thumb 48 on a 500 track: 452 of room for 99000 of scroll.
    expect(dragScroll(long, 0, 452, 500, 48)).toBe(99000);
  });

  test("does nothing when the thumb fills the track", () => {
    expect(dragScroll({ content: 500, viewport: 1080, offset: 0 }, 0, 50, 400)).toBe(0);
  });
});

describe("track press", () => {
  const thumb = { start: 300, length: 300 };
  test("pages towards the press", () => {
    expect(trackPressDirection(thumb, 100)).toBe(-1);
    expect(trackPressDirection(thumb, 700)).toBe(1);
    expect(trackPressDirection(thumb, 450)).toBe(0);
  });

  test("a page is most of a viewport, clamped", () => {
    expect(pageScroll(page, 1)).toBe(972);
    expect(pageScroll({ ...page, offset: 1500 }, 1)).toBe(2160);
    expect(pageScroll({ ...page, offset: 500 }, -1)).toBe(0);
    expect(pageScroll(page, 1, 1)).toBe(1080);
  });
});

describe("wheel", () => {
  test("converts lines and pages to pixels", () => {
    expect(wheelPixels(3, 0, 1080)).toBe(3);
    expect(wheelPixels(3, 1, 1080)).toBe(120);
    expect(wheelPixels(1, 2, 1080)).toBe(1080);
  });

  test("scrolls until the end, then lets the wheel go", () => {
    expect(wheelScroll(page, 120)).toBe(120);
    expect(wheelScroll(page, -120)).toBeNull();
    expect(wheelScroll({ ...page, offset: 2160 }, 50)).toBeNull();
    expect(wheelScroll({ ...page, offset: 2100 }, 500)).toBe(2160);
    expect(wheelScroll(page, 0)).toBeNull();
  });

  test("past an end (where the remote left it), the wheel never pulls the list back the other way", () => {
    const past = { ...page, offset: 2208 };
    expect(wheelScroll(past, 15)).toBeNull();
    expect(wheelScroll(past, -15)).toBe(2193);
    expect(wheelScroll({ ...page, offset: -20 }, -15)).toBeNull();
    expect(wheelScroll({ ...page, offset: -20 }, 15)).toBe(-5);
  });
});

describe("visibility", () => {
  const base = { scrollable: true, pointer: false, scrolling: false, hovered: false };
  test("pointer: shows while the pointer is in use, hides after a remote key", () => {
    expect(scrollBarVisible({ ...base, show: "pointer", pointer: true })).toBe(true);
    expect(scrollBarVisible({ ...base, show: "pointer", scrolling: true })).toBe(false);
  });

  test("scroll: shows while the content moves or the pointer is over it", () => {
    expect(scrollBarVisible({ ...base, show: "scroll" })).toBe(false);
    expect(scrollBarVisible({ ...base, show: "scroll", scrolling: true })).toBe(true);
    expect(scrollBarVisible({ ...base, show: "scroll", hovered: true })).toBe(true);
  });

  test("always shows, but never when nothing scrolls", () => {
    expect(scrollBarVisible({ ...base, show: "always" })).toBe(true);
    expect(scrollBarVisible({ ...base, show: "always", scrollable: false })).toBe(false);
    expect(scrollBarVisible({ ...base, show: "pointer", pointer: true, scrollable: false })).toBe(false);
  });

  test("never: hidden whatever happens", () => {
    expect(scrollBarVisible({ ...base, show: "never", pointer: true, scrolling: true, hovered: true })).toBe(false);
  });
});

test("metrics change by half a pixel or more", () => {
  expect(metricsChanged(undefined, page)).toBe(true);
  expect(metricsChanged(page, { ...page, offset: 0.2 })).toBe(false);
  expect(metricsChanged(page, { ...page, offset: 1 })).toBe(true);
  expect(metricsChanged(page, { ...page, content: 3300 })).toBe(true);
});

describe("wheel kind", () => {
  test("lines, pages and whole legacy steps are a wheel's notches", () => {
    expect(wheelKind({ deltaX: 0, deltaY: 3, deltaMode: 1 })).toBe("notch");
    expect(wheelKind({ deltaX: 0, deltaY: 1, deltaMode: 2 })).toBe("notch");
    expect(wheelKind({ deltaX: 0, deltaY: 100, deltaMode: 0, wheelDeltaY: -120 })).toBe("notch");
    expect(wheelKind({ deltaX: 0, deltaY: 200, deltaMode: 0, wheelDeltaY: -240 })).toBe("notch");
  });

  test("a trackpad's fine deltas are followed", () => {
    expect(wheelKind({ deltaX: 0, deltaY: 4.5, deltaMode: 0, wheelDeltaY: -13 })).toBe("trackpad");
    expect(wheelKind({ deltaX: -12, deltaY: 1, deltaMode: 0, wheelDeltaX: 36 })).toBe("trackpad");
    expect(wheelKind({ deltaX: 0, deltaY: 7, deltaMode: 0 })).toBe("trackpad");
    expect(wheelKind({ deltaX: 0, deltaY: 100, deltaMode: 0 })).toBe("notch");
  });
});

describe("wheel axis", () => {
  test("a column takes the up-and-down wheel only", () => {
    expect(wheelAlong({ deltaX: 2, deltaY: 30, deltaMode: 0 }, "vertical")).toBe(30);
    expect(wheelAlong({ deltaX: 30, deltaY: 2, deltaMode: 0 }, "vertical")).toBe(0);
    expect(wheelAlong({ deltaX: 0, deltaY: 30, deltaMode: 0, shiftKey: true }, "vertical")).toBe(0);
  });

  test("a row takes a sideways swipe, or Shift with the wheel", () => {
    expect(wheelAlong({ deltaX: 30, deltaY: 2, deltaMode: 0 }, "horizontal")).toBe(30);
    expect(wheelAlong({ deltaX: 0, deltaY: 40, deltaMode: 0, shiftKey: true }, "horizontal")).toBe(40);
    expect(wheelAlong({ deltaX: 0, deltaY: 40, deltaMode: 0 }, "horizontal")).toBe(0);
  });
});

describe("smooth scroll", () => {
  test("eases out from the start to the end, then stays", () => {
    expect(smoothScrollAt(0, 100, 0)).toBe(0);
    expect(smoothScrollAt(0, 100, 100)).toBe(87.5);
    expect(smoothScrollAt(0, 100, 200)).toBe(100);
    expect(smoothScrollAt(0, 100, 900)).toBe(100);
    expect(smoothScrollAt(100, 0, 100)).toBe(12.5);
    expect(smoothScrollAt(0, 100, 10, 0)).toBe(100);
  });
});

describe("reveal", () => {
  const view = { content: 3000, viewport: 1000, offset: 1000 };
  test("an item in view stays put", () => {
    expect(revealScroll(view, 1200, 300)).toBeNull();
  });

  test("an item above or below scrolls just into view, with the margin", () => {
    expect(revealScroll(view, 400, 300, 50)).toBe(350);
    expect(revealScroll(view, 2500, 300, 50)).toBe(1850);
  });

  test("clamps at the ends, and an item longer than the viewport aligns its start", () => {
    expect(revealScroll(view, 2800, 200, 50)).toBe(2000);
    expect(revealScroll(view, 0, 100, 50)).toBe(0);
    expect(revealScroll(view, 2100, 1200, 0)).toBe(2000);
  });
});
