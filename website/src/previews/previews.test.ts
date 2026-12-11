import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";
import { createRoot } from "solid-js";
import { previews } from "./index";

const docs = fileURLToPath(new URL("../content/docs/", import.meta.url));
const used = readdirSync(docs, { recursive: true, encoding: "utf8" })
  .filter((f) => f.endsWith(".md"))
  .flatMap((f) => [...readFileSync(docs + f, "utf8").matchAll(/<tv-preview name="([^"]+)">/g)].map((m) => m[1]));

test("every <tv-preview> in the docs names a preview, and every preview is shown", () => {
  expect(used.filter((name) => !previews[name])).toEqual([]);
  expect(Object.keys(previews).filter((name) => !used.includes(name))).toEqual([]);
});

test.each(Object.keys(previews))("%s renders", (name) => {
  const Preview = previews[name]!;
  createRoot((dispose) => {
    expect(Preview({})).toBeTruthy();
    dispose();
  });
});
