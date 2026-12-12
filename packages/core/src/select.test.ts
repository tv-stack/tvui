import { expect, test } from "vitest";
import { filterSelect, flattenSelect, foldText, matchOption, selectLabel, selectOptionLabel, typeahead } from "./index";

const items = [
  "Auto",
  { group: "Asia", options: ["Japan", { value: "vn", label: "Việt Nam", description: "Hà Nội" }, "Korea"] },
  { group: "Europe", options: ["France", { value: "de", label: "Germany", disabled: true }] },
];

test("flattenSelect: strings become options, groups mark their first entry", () => {
  const flat = flattenSelect(items);
  expect(flat.map((e) => e.option.value)).toEqual(["Auto", "Japan", "vn", "Korea", "France", "de"]);
  expect(flat.map((e) => e.first)).toEqual([false, true, false, false, true, false]);
  expect(flat[2]).toMatchObject({ group: "Asia", option: { label: "Việt Nam", description: "Hà Nội" } });
});

test("search ignores case and accents, matches descriptions, and moves headings to the first match", () => {
  expect(foldText("Đà Nẵng")).toBe("da nang");
  expect(matchOption({ value: 1, label: "Việt Nam" }, "viet")).toBe(true);
  expect(matchOption({ value: 1, label: "Việt Nam", description: "Hà Nội" }, "ha noi")).toBe(true);
  const flat = flattenSelect(items);
  const found = filterSelect(flat, "an");
  expect(found.map((e) => e.option.label)).toEqual(["Japan", "France", "Germany"]);
  expect(found.map((e) => e.first)).toEqual([true, true, false]);
  expect(filterSelect(flat, "nam").map((e) => [e.option.label, e.first])).toEqual([["Việt Nam", true]]);
  expect(filterSelect(flat, "a").length).toBe(6);
  expect(filterSelect(flat, "  ")).toEqual(flat);
  expect(filterSelect(flat, "x", (o, q) => o.label.startsWith("K") && q === "x").map((e) => e.option.label)).toEqual(["Korea"]);
});

test("typeahead: a prefix from the current option, one repeated letter cycles, disabled ones are skipped", () => {
  const labels = ["Canada", "Chile", "China", "Cuba", "Denmark"];
  expect(typeahead(labels, -1, "c")).toBe(0);
  expect(typeahead(labels, 0, "c")).toBe(1);
  expect(typeahead(labels, 3, "c")).toBe(0);
  expect(typeahead(labels, 1, "ch")).toBe(1);
  expect(typeahead(labels, 1, "chi")).toBe(1);
  expect(typeahead(labels, 1, "chin")).toBe(2);
  expect(typeahead(labels, 0, "ccc")).toBe(1);
  expect(typeahead(labels, 0, "c", (i) => i !== 1)).toBe(2);
  expect(typeahead(labels, 0, "z")).toBe(-1);
  expect(typeahead(["Đà Nẵng"], -1, "d")).toBe(0);
});

test("spoken labels", () => {
  expect(selectLabel({ label: "Country", value: "Japan" })).toBe("Country, pop-up button, Japan");
  expect(selectLabel({ label: "Country", placeholder: "Choose a country", expanded: true })).toBe("Country, pop-up button, Choose a country, expanded");
  expect(selectLabel({ disabled: true })).toBe("pop-up button, none, dimmed");
  expect(selectOptionLabel({ value: 1, label: "Japan" }, 1, 6, true, "Asia")).toBe("Asia, Japan, selected, 2 of 6");
  expect(selectOptionLabel({ value: 1, label: "Germany", disabled: true }, 5, 6, false)).toBe("Germany, dimmed, 6 of 6");
});
