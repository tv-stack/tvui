import { expect, test } from "vitest";
import {
  canSelectStep,
  clampPage,
  edgeIndex,
  edgeKey,
  flattenTree,
  isTypeaheadKey,
  menuItemLabel,
  pageLabel,
  paginationItems,
  paginationKey,
  placePopup,
  stepLabel,
  stepStatus,
  tabLabel,
  treeItemLabel,
  treePath,
  typeaheadIndex,
  type PaginationItem,
} from "./index";

test("edgeIndex finds the first and last enabled item; edgeKey maps Home and End", () => {
  const enabled = (i: number) => i !== 0 && i !== 4;
  expect(edgeIndex(5, "first", enabled)).toBe(1);
  expect(edgeIndex(5, "last", enabled)).toBe(3);
  expect(edgeIndex(3, "first", () => false)).toBe(null);
  expect(edgeIndex(0, "last")).toBe(null);
  expect(edgeKey("Home")).toBe("first");
  expect(edgeKey("End")).toBe("last");
  expect(edgeKey("ArrowUp")).toBe(null);
});

test("type-ahead moves to the next match, cycles on a repeated letter and skips disabled items", () => {
  const labels = ["Open", "Copy", "Cut", "Paste", "Close"];
  expect(typeaheadIndex(labels, 0, "c")).toBe(1);
  expect(typeaheadIndex(labels, 1, "c")).toBe(2);
  expect(typeaheadIndex(labels, 2, "cc")).toBe(4);
  expect(typeaheadIndex(labels, 4, "c")).toBe(1);
  // A longer query keeps the current item while it matches.
  expect(typeaheadIndex(labels, 1, "co")).toBe(1);
  expect(typeaheadIndex(labels, 1, "cl")).toBe(4);
  expect(typeaheadIndex(labels, 0, "C", (i) => i !== 1)).toBe(2);
  expect(typeaheadIndex(labels, 0, "x")).toBe(null);
  expect(typeaheadIndex(labels, 0, " ")).toBe(null);
  expect(isTypeaheadKey("a")).toBe(true);
  expect(isTypeaheadKey("ArrowUp")).toBe(false);
  expect(isTypeaheadKey(" ")).toBe(false);
});

test("tabLabel reads the label, the badge, the position and the selection", () => {
  expect(tabLabel("Movies", { index: 1, count: 5, selected: true })).toBe("Movies, tab, 2 of 5, selected");
  expect(tabLabel("Downloads", { index: 3, count: 5, selected: false, badge: 3 })).toBe("Downloads, 3, tab, 4 of 5");
  expect(tabLabel("Phim", { index: 0, count: 2, selected: true }, { tab: "thẻ", of: "trên", selected: "đang chọn" })).toBe(
    "Phim, thẻ, 1 trên 2, đang chọn",
  );
});

const show = (items: PaginationItem[]) => items.map((i) => (i.type === "page" ? i.page : "…")).join(" ");

test("paginationItems shows every page when they fit, else a fixed number of slots", () => {
  expect(show(paginationItems({ page: 2, total: 5 }))).toBe("1 2 3 4 5");
  expect(show(paginationItems({ page: 1, total: 7 }))).toBe("1 2 3 4 5 6 7");
  expect(show(paginationItems({ page: 1, total: 20 }))).toBe("1 2 3 4 5 … 20");
  expect(show(paginationItems({ page: 4, total: 20 }))).toBe("1 2 3 4 5 … 20");
  expect(show(paginationItems({ page: 5, total: 20 }))).toBe("1 … 4 5 6 … 20");
  expect(show(paginationItems({ page: 17, total: 20 }))).toBe("1 … 16 17 18 19 20");
  expect(show(paginationItems({ page: 20, total: 20 }))).toBe("1 … 16 17 18 19 20");
  expect(show(paginationItems({ page: 10, total: 100, siblings: 2, boundaries: 2 }))).toBe("1 2 … 8 9 10 11 12 … 99 100");
  // The same number of slots for every page.
  for (let page = 1; page <= 30; page++) expect(paginationItems({ page, total: 30 })).toHaveLength(7);
  expect(paginationItems({ page: 1, total: 0 })).toEqual([]);
  expect(show(paginationItems({ page: 99, total: 3 }))).toBe("1 2 3");
});

test("clampPage, paginationKey and pageLabel", () => {
  expect(clampPage(0, 10)).toBe(1);
  expect(clampPage(12, 10)).toBe(10);
  expect(clampPage(3, 0)).toBe(1);
  expect(paginationKey("PageDown")).toBe("next");
  expect(paginationKey("ChannelUp")).toBe("previous");
  expect(paginationKey("Home")).toBe("first");
  expect(paginationKey("End")).toBe("last");
  expect(paginationKey("Enter")).toBe(null);
  expect(pageLabel(3, 10, true)).toBe("Page 3 of 10, current");
  expect(pageLabel(4, 10, false)).toBe("Page 4 of 10");
});

test("stepStatus, canSelectStep and stepLabel", () => {
  expect([0, 1, 2].map((i) => stepStatus(i, 1))).toEqual(["complete", "current", "upcoming"]);
  expect(stepStatus(2, 1, true)).toBe("error");
  expect(canSelectStep(0, 1)).toBe(true);
  expect(canSelectStep(2, 1)).toBe(false);
  expect(canSelectStep(2, 1, { linear: false })).toBe(true);
  expect(canSelectStep(0, 1, { disabled: true })).toBe(false);
  expect(stepLabel("Payment", { index: 1, count: 4, status: "current" })).toBe("Step 2 of 4, Payment, current");
  expect(stepLabel("Account", { index: 0, count: 4, status: "complete", description: "ada@example.com" })).toBe(
    "Step 1 of 4, Account, complete, ada@example.com",
  );
});

test("placePopup opens on the side asked, flips when there is no room, and stays on the stage", () => {
  const stage = { width: 1920, height: 1080 };
  const size = { width: 400, height: 300 };
  const anchor = { x: 100, y: 100, width: 200, height: 60 };
  expect(placePopup({ anchor, size, stage, offset: 8 })).toEqual({ x: 100, y: 168, placement: "bottom-start" });
  expect(placePopup({ anchor: { ...anchor, x: 600 }, size, stage, placement: "bottom-end" })).toEqual({ x: 400, y: 160, placement: "bottom-end" });
  // Lined up with the end edge would leave the stage: lined up with the start edge.
  expect(placePopup({ anchor, size, stage, placement: "bottom-end" })).toEqual({ x: 100, y: 160, placement: "bottom-start" });
  // No room below: above.
  const low = { x: 100, y: 900, width: 200, height: 60 };
  expect(placePopup({ anchor: low, size, stage, offset: 8 })).toEqual({ x: 100, y: 592, placement: "top-start" });
  // No room on the right: on the left.
  const right = { x: 1700, y: 100, width: 200, height: 60 };
  expect(placePopup({ anchor: right, size, stage, placement: "right-start" })).toEqual({ x: 1300, y: 100, placement: "left-start" });
  // Lined up with the start edge would overflow the stage: lined up with the end edge.
  expect(placePopup({ anchor: { x: 1800, y: 100, width: 100, height: 60 }, size, stage })).toEqual({ x: 1500, y: 160, placement: "bottom-end" });
  // A point (a right click), kept inside the stage with a margin.
  expect(placePopup({ anchor: { x: 1900, y: 1070, width: 0, height: 0 }, size, stage, margin: 16 })).toEqual({
    x: 1500,
    y: 764,
    placement: "top-end",
  });
  // Bigger than the stage on both sides: pinned to the margin.
  expect(placePopup({ anchor, size: { width: 400, height: 2000 }, stage, margin: 10 }).y).toBe(10);
});

test("menuItemLabel names the kind and state", () => {
  expect(menuItemLabel("Open", { kind: "item" })).toBe("Open");
  expect(menuItemLabel("Subtitles", { kind: "checkbox", checked: true })).toBe("Subtitles, checkbox, checked");
  expect(menuItemLabel("Subtitles", { kind: "checkbox", checked: false })).toBe("Subtitles, checkbox, not checked");
  expect(menuItemLabel("English", { kind: "radio", checked: true })).toBe("English, option, selected");
  expect(menuItemLabel("Audio", { kind: "submenu", hint: "English" })).toBe("Audio, submenu, English");
  expect(menuItemLabel("Delete", { kind: "item", description: "Removes the download" })).toBe("Delete, Removes the download");
});

const tree = [
  { value: "home" },
  {
    value: "library",
    items: [{ value: "movies" }, { value: "shows", items: [{ value: "drama" }] }],
  },
  { value: "settings" },
];

test("flattenTree opens only the expanded branches; treePath finds the ancestors", () => {
  const rows = (open: string[]) => flattenTree(tree, open).map((r) => `${"-".repeat(r.depth)}${r.item.value}${r.hasChildren ? (r.expanded ? "▾" : "▸") : ""}`);
  expect(rows([])).toEqual(["home", "library▸", "settings"]);
  expect(rows(["library"])).toEqual(["home", "library▾", "-movies", "-shows▸", "settings"]);
  expect(rows(["library", "shows"])).toEqual(["home", "library▾", "-movies", "-shows▾", "--drama", "settings"]);
  // A sub-branch stays closed while its parent is.
  expect(rows(["shows"])).toEqual(["home", "library▸", "settings"]);
  expect(flattenTree(tree, new Set(["library"]))[2]).toMatchObject({ parent: "library", depth: 1 });
  expect(treePath(tree, "drama")).toEqual(["library", "shows"]);
  expect(treePath(tree, "home")).toEqual([]);
  expect(treePath(tree, "nowhere")).toEqual([]);
});

test("treeItemLabel reads the badge, the branch state and the current page", () => {
  expect(treeItemLabel("Movies", { active: true, hasChildren: false, expanded: false })).toBe("Movies, current page");
  expect(treeItemLabel("Library", { active: false, hasChildren: true, expanded: false })).toBe("Library, collapsed");
  expect(treeItemLabel("Downloads", { active: false, hasChildren: false, expanded: false, badge: 3 })).toBe("Downloads, 3");
});
