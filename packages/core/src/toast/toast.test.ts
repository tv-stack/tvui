import { describe, expect, test } from "vitest";
import {
  clockLeft,
  pauseClock,
  removeToast,
  resumeClock,
  startClock,
  toastAnnouncement,
  toastPlacements,
  toastUrgent,
  upsertToast,
  visibleToasts,
  type ToastPlacement,
} from "./index";

const t = (id: string, placement: ToastPlacement = "top-right", text = id) => ({ id, placement, text });

describe("the toast queue", () => {
  test("adds newest last; the same id replaces in place", () => {
    let list = upsertToast([], t("a"));
    list = upsertToast(list, t("b"));
    list = upsertToast(list, t("a", "top-right", "again"));
    expect(list.map((x) => x.text)).toEqual(["again", "b"]);
    expect(removeToast(list, "a").map((x) => x.id)).toEqual(["b"]);
  });

  test("shows at most `max` per placement, oldest first; the rest wait", () => {
    const list = [t("a"), t("b", "bottom-center"), t("c"), t("d")];
    expect(visibleToasts(list, "top-right", 2).map((x) => x.id)).toEqual(["a", "c"]);
    expect(visibleToasts(removeToast(list, "a"), "top-right", 2).map((x) => x.id)).toEqual(["c", "d"]);
    expect(toastPlacements(list)).toEqual(["top-right", "bottom-center"]);
  });
});

describe("the toast clock", () => {
  test("counts down, pauses and resumes", () => {
    let c = startClock(5000, 1000);
    expect(clockLeft(c, 3000)).toBe(3000);
    c = pauseClock(c, 3000);
    expect(clockLeft(c, 9000)).toBe(3000);
    expect(pauseClock(c, 9500)).toBe(c);
    c = resumeClock(c, 10_000);
    expect(resumeClock(c, 11_000)).toBe(c);
    expect(clockLeft(c, 12_000)).toBe(1000);
    expect(clockLeft(c, 20_000)).toBe(0);
  });
});

test("announcements: errors and warnings interrupt, and say what they are", () => {
  expect(toastUrgent("error")).toBe(true);
  expect(toastUrgent("success")).toBe(false);
  expect(toastAnnouncement({ type: "error", title: "Upload failed", message: "Try again" })).toBe("Error, Upload failed, Try again");
  expect(toastAnnouncement({ message: "Saved" })).toBe("Saved");
});
