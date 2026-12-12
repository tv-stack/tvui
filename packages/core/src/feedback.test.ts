import { expect, test } from "vitest";
import { alertLabel, emptyLabel, isDismissKey, timeLeft } from "./index";

test("alertLabel reads the variant, the title and the message as sentences", () => {
  expect(alertLabel("warning", "Storage almost full", "Free up space to keep recording")).toBe(
    "Warning: Storage almost full. Free up space to keep recording.",
  );
  expect(alertLabel("default", "Saved", "Your list is up to date.")).toBe("Saved. Your list is up to date.");
  expect(alertLabel("error", "Error: payment failed")).toBe("Error: payment failed.");
  expect(alertLabel("success", undefined, "Profile updated!")).toBe("Success: Profile updated!");
  expect(alertLabel("info")).toBe("Info");
  expect(alertLabel("default")).toBe("");
});

test("emptyLabel joins the title and the description", () => {
  expect(emptyLabel("No results", "Try another search.")).toBe("No results. Try another search.");
  expect(emptyLabel("Your list is empty")).toBe("Your list is empty");
  expect(emptyLabel(undefined, " ")).toBe("");
});

test("Back and Escape dismiss; other keys do not", () => {
  expect(isDismissKey("Back")).toBe(true);
  expect(isDismissKey("Escape")).toBe(true);
  expect(isDismissKey("Backspace")).toBe(false);
  expect(isDismissKey("Enter")).toBe(false);
});

test("timeLeft counts down from where it last started", () => {
  expect(timeLeft(5000, 1000, 3000)).toBe(3000);
  expect(timeLeft(5000, 1000, 9000)).toBe(0);
  expect(timeLeft(5000, 1000, 500)).toBe(5000);
});
