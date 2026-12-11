import { afterEach, describe, expect, test, vi } from "vitest";
import { flush } from "solid-js";
import { mount, type TestNode } from "@tvui-kit/adapter-test";
import { Input, type InputProps } from "../Input";
import type { TextField } from "../createTextField";
import { contextMenu, type ContextMenuOptions } from "./index";

// fontSize 20 in the test adapter: 10 pixels per character.
async function setup(props: Partial<InputProps> = {}, options: ContextMenuOptions = {}) {
  let field!: TextField;
  const mounted = await mount(() => (
    <Input label="Name" width={300} fontSize={20} lineHeight={30} extensions={[contextMenu(options)]} fieldRef={(f) => (field = f)} {...props} />
  ));
  mounted.root.focus();
  const menu = () => mounted.host.overlays[0];
  const items = () => (menu() ? [...menu()!.walk()].filter((n) => n.kind === "focusable") : []);
  const labels = () => items().map((n) => n.label);
  const item = (label: string) => items().find((n) => n.label === label)!;
  return { ...mounted, field: () => field, menu, items, labels, item };
}

// The menu opens on the next flush, and takes focus a microtask later.
const settle = async () => {
  for (let i = 0; i < 3; i++) {
    await Promise.resolve();
    flush();
  }
};

describe("context menu", () => {
  afterEach(() => vi.useRealTimers());

  test("a right click outside the selection moves the caret there, edits, and opens the menu with focus on its first item", async () => {
    const { root, host, field, labels, items } = await setup({ defaultValue: "hello world" });
    expect(root.contextMenu(31, 10)).toBe(true);
    await settle();
    expect(field().editing()).toBe(true);
    expect(field().selection()).toEqual({ anchor: 3, focus: 3 });
    expect(labels()).toEqual(["Paste", "Select all"]);
    expect(host.focused() === items()[0]).toBe(true);
    // The field keeps editing while its menu has focus.
    expect(field().editing()).toBe(true);
  });

  test("a right click inside the selection keeps it, and the app's items see the index under the pointer", async () => {
    const seen: number[] = [];
    const { root, field, labels } = await setup(
      { defaultValue: "hello world" },
      { items: (ctx) => (seen.push(ctx.index), [{ id: "define", label: `Define (${ctx.inSelection})`, onSelect() {} }]) },
    );
    root.click(81, 10, { clicks: 2 });
    expect(field().selection()).toEqual({ anchor: 6, focus: 11 });
    root.contextMenu(91, 10);
    await settle();
    expect(field().selection()).toEqual({ anchor: 6, focus: 11 });
    expect(seen.at(-1)).toBe(9);
    expect(labels()).toEqual(["Define (true)", "Cut", "Copy", "Paste", "Select all"]);
  });

  test("read-only offers Copy and Select all; masked offers no Cut and no Copy", async () => {
    const ro = await setup({ defaultValue: "hello", readOnly: true });
    ro.root.click(21, 10, { clicks: 2 });
    ro.root.contextMenu(21, 10);
    await settle();
    expect(ro.labels()).toEqual(["Copy"]);
    ro.dispose();
    const ro2 = await setup({ defaultValue: "hello world", readOnly: true });
    ro2.root.click(21, 10, { clicks: 2 });
    ro2.root.contextMenu(21, 10);
    await settle();
    expect(ro2.labels()).toEqual(["Copy", "Select all"]);
    ro2.dispose();
    const pw = await setup({ defaultValue: "secret", masked: true });
    pw.root.click(21, 10, { clicks: 3 });
    pw.root.contextMenu(21, 10);
    await settle();
    expect(pw.labels()).toEqual(["Paste"]);
  });

  test("Cut and Paste go through the platform clipboard, and focus comes back to the editing field", async () => {
    const { root, host, field, item } = await setup({ defaultValue: "hello world" });
    root.click(81, 10, { clicks: 2 });
    root.contextMenu(81, 10);
    await settle();
    item("Cut").press();
    await settle();
    expect(field().value()).toBe("hello ");
    expect(host.clipboardData.text).toBe("world");
    expect(host.focused()).toBe(root);
    expect(field().editing()).toBe(true);
    expect(host.overlays).toHaveLength(0);
    host.clipboardData = { text: "there", files: [] };
    root.contextMenu(61, 10);
    await settle();
    item("Paste").press();
    await settle();
    await settle();
    expect(field().value()).toBe("hello there");
  });

  test("without the platform's clipboard (refused), the kit's own is used", async () => {
    const { root, host, field, item } = await setup({ defaultValue: "abc" });
    host.clipboardDenied = true;
    root.click(11, 10, { clicks: 3 });
    root.contextMenu(11, 10);
    await settle();
    item("Copy").press();
    root.click(31, 10);
    root.contextMenu(31, 10);
    await settle();
    item("Paste").press();
    await settle();
    await settle();
    expect(field().value()).toBe("abcabc");
  });

  test("Back closes the menu and gives focus back to the field; a press outside closes it too", async () => {
    const { root, host, field, items } = await setup({ defaultValue: "hello" });
    root.contextMenu(11, 10);
    await settle();
    host.keyDown("Back");
    expect(host.overlays).toHaveLength(0);
    expect(host.focused()).toBe(root);
    expect(field().editing()).toBe(true);
    root.contextMenu(11, 10);
    await settle();
    expect(items().length).toBeGreaterThan(0);
    host.pressOutside();
    await settle();
    expect(host.overlays).toHaveLength(0);
    // Focus was on the menu, and went nowhere: editing ends.
    expect(field().editing()).toBe(false);
  });

  test("the ContextMenu key opens it at the caret while editing", async () => {
    const { host, labels } = await setup({ defaultValue: "hi" });
    host.key("enter");
    expect(host.keyDown("ContextMenu")).toBe(true);
    await settle();
    expect(labels()).toEqual(["Paste", "Select all"]);
  });

  test("off: `enabled: false` leaves the right click to the platform; onOpen replaces the menu", async () => {
    const off = await setup({ defaultValue: "hi" }, { enabled: false });
    expect(off.root.contextMenu(5, 5)).toBe(false);
    expect(off.host.overlays).toHaveLength(0);
    off.dispose();
    const onOpen = vi.fn(() => true);
    const own = await setup({ defaultValue: "hello" }, { onOpen });
    expect(own.root.contextMenu(21, 10)).toBe(true);
    await settle();
    expect(own.host.overlays).toHaveLength(0);
    expect(onOpen).toHaveBeenCalledWith(expect.objectContaining({ index: 2, inSelection: false, commands: ["paste", "selectAll"], x: 21, y: 10 }));
  });

  test("an Input without the extension takes no right click", async () => {
    const { root } = await mount(() => <Input label="Plain" width={300} defaultValue="hi" />);
    expect((root as TestNode).contextMenu(5, 5)).toBe(false);
  });
});
