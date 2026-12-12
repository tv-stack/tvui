import { expect, test } from "vitest";
import { resolveSrc, toTextureOptions } from "../src/image";

test("a relative image address is resolved against the page; others pass through", () => {
  expect(resolveSrc(undefined)).toBeNull();
  expect(resolveSrc("")).toBeNull();
  expect(resolveSrc("https://example.com/a.png")).toBe("https://example.com/a.png");
  expect(resolveSrc("data:image/svg+xml,<svg/>")).toBe("data:image/svg+xml,<svg/>");
  expect(resolveSrc("blob:https://example.com/1")).toBe("blob:https://example.com/1");
  if (typeof document === "undefined") {
    expect(resolveSrc("/images/a.jpg")).toBe("/images/a.jpg");
  } else {
    expect(resolveSrc("/images/a.jpg")).toBe(new URL("/images/a.jpg", document.baseURI).href);
    expect(resolveSrc("a.jpg")).toBe(new URL("a.jpg", document.baseURI).href);
  }
});

test("fit becomes the renderer's resize mode", () => {
  expect(toTextureOptions("cover")).toEqual({ resizeMode: { type: "cover" } });
  expect(toTextureOptions("contain")).toEqual({ resizeMode: { type: "contain" } });
  expect(toTextureOptions("fill")).toBeUndefined();
});
