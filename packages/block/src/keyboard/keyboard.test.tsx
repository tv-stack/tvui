import { expect, test, vi } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { OnScreenKeyboard } from ".";
import { SearchPanel } from "../search";

test("Enter types the focused key; Space, Delete and Clear; a hardware keyboard types too", async () => {
  const onInput = vi.fn();
  const onDelete = vi.fn();
  const onClear = vi.fn();
  const onBack = vi.fn();
  const { root, host } = await mount(() => <OnScreenKeyboard autofocus onInput={onInput} onDelete={onDelete} onClear={onClear} onBack={onBack} />);
  await Promise.resolve();
  const rows = root.children;
  expect(rows.map((r) => r.children.length)).toEqual([6, 6, 6, 6, 6, 6, 3]);
  expect(host.focused()!.label).toBe("a");
  host.key("right");
  host.key("enter");
  expect(onInput).toHaveBeenLastCalledWith("b");
  host.keyDown("Q");
  expect(onInput).toHaveBeenLastCalledWith("q");
  host.keyDown("Backspace");
  expect(onDelete).toHaveBeenCalledOnce();
  host.keyDown("Escape");
  expect(onBack).toHaveBeenCalledOnce();
  rows[6]!.children[2]!.focus();
  host.key("enter");
  expect(onClear).toHaveBeenCalledOnce();
  rows[6]!.children[0]!.focus();
  host.key("enter");
  expect(onInput).toHaveBeenLastCalledWith(" ");
});

test("SearchPanel: the keyboard edits the query; the results sit to its right", async () => {
  const onQueryChange = vi.fn();
  const results = [{ id: 1, title: "Quiet Field" }];
  const { root, host } = await mount(() => <SearchPanel query="qu" onQueryChange={onQueryChange} results={results} />);
  await Promise.resolve();
  const texts = [...root.walk()].filter((n) => n.kind === "text").map((n) => n.text);
  expect(texts[0]).toBe("qu|");
  expect(texts).toContain('Results for "qu"');
  host.key("enter");
  expect(onQueryChange).toHaveBeenLastCalledWith("qua");
  host.keyDown("Backspace");
  expect(onQueryChange).toHaveBeenLastCalledWith("q");
  for (let i = 0; i < 6; i++) host.key("right");
  expect(host.focused()!.label).toBe("Quiet Field");
});

test("SearchPanel: no results shows the empty line", async () => {
  const { root } = await mount(() => <SearchPanel query="zz" onQueryChange={() => {}} results={[]} />);
  const texts = [...root.walk()].filter((n) => n.kind === "text").map((n) => n.text);
  expect(texts).toContain('No results for "zz"');
});
