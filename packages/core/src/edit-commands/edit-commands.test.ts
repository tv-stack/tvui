import { describe, expect, test } from "vitest";
import { caret } from "../text";
import { contextSelection, editCommands } from "./index";

const sel = (anchor: number, focus: number) => ({ anchor, focus });

describe("editCommands", () => {
  test("a selection in an editable field: everything", () => {
    expect(editCommands({ value: "hello world", selection: sel(0, 5) })).toEqual(["cut", "copy", "paste", "selectAll"]);
  });
  test("no selection: Paste and Select all only", () => {
    expect(editCommands({ value: "hello", selection: caret(2) })).toEqual(["paste", "selectAll"]);
  });
  test("read-only: Copy and Select all", () => {
    expect(editCommands({ value: "hello", selection: sel(1, 3), readOnly: true })).toEqual(["copy", "selectAll"]);
  });
  test("masked: no Cut and no Copy", () => {
    expect(editCommands({ value: "secret", selection: sel(0, 3), masked: true })).toEqual(["paste", "selectAll"]);
  });
  test("everything selected: no Select all; an empty field: Paste alone", () => {
    expect(editCommands({ value: "abc", selection: sel(3, 0) })).toEqual(["cut", "copy", "paste"]);
    expect(editCommands({ value: "", selection: caret(0) })).toEqual(["paste"]);
    expect(editCommands({ value: "", selection: caret(0), readOnly: true })).toEqual([]);
  });
});

describe("contextSelection", () => {
  test("inside the selection (edges too) keeps it", () => {
    expect(contextSelection(sel(2, 6), 4)).toEqual({ selection: sel(2, 6), inSelection: true });
    expect(contextSelection(sel(6, 2), 6)).toEqual({ selection: sel(6, 2), inSelection: true });
  });
  test("outside the selection, or with none, moves the caret there", () => {
    expect(contextSelection(sel(2, 6), 8)).toEqual({ selection: caret(8), inSelection: false });
    expect(contextSelection(caret(3), 3)).toEqual({ selection: caret(3), inSelection: false });
  });
});
