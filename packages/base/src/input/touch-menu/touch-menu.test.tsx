import { afterEach, describe, expect, test, vi } from "vitest";
import { flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Input, type InputProps } from "../Input";
import { LONG_PRESS, type TextField } from "../createTextField";
import { touchMenu } from "./index";

// fontSize 20 in the test adapter: 10 pixels per character; lines 30 high.
async function setup(props: Partial<InputProps> = {}) {
  let field!: TextField;
  const mounted = await mount(() => (
    <Input label="Notes" width={300} fontSize={20} lineHeight={30} extensions={[touchMenu()]} fieldRef={(f) => (field = f)} {...props} />
  ));
  mounted.root.focus();
  const labels = () => (mounted.host.overlays[0] ? [...mounted.host.overlays[0].walk()].filter((n) => n.kind === "focusable").map((n) => n.label) : []);
  const item = (label: string) => [...mounted.host.overlays[0]!.walk()].find((n) => n.kind === "focusable" && n.label === label)!;
  return { ...mounted, field: () => field, labels, item };
}

const touch = { pointerType: "touch" as const };
const settle = async () => {
  await vi.advanceTimersByTimeAsync(0);
  flush();
};
const longPress = async (root: Awaited<ReturnType<typeof setup>>["root"], x: number, y = 10) => {
  root.pointerDown(x, y, touch);
  vi.advanceTimersByTime(LONG_PRESS);
  flush();
  root.pointerUp(x, y);
  await settle();
};

describe("touch menu", () => {
  afterEach(() => vi.useRealTimers());
  const fakeTimers = () => vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "queueMicrotask"] });

  test("a long press on a word shows the menu above the selection, without taking focus", async () => {
    const { root, host, field, labels } = await setup({ defaultValue: "hello big world", x: 400, y: 300 });
    fakeTimers();
    await longPress(root, 73);
    expect(field().selection()).toEqual({ anchor: 6, focus: 9 });
    expect(labels()).toEqual(["Cut", "Copy", "Paste", "Select all"]);
    const overlay = host.overlays[0]!;
    // Centered over the word (x 60..90 in the field at 400), its bottom edge on the line's top.
    expect(overlay.props.x + overlay.props.width / 2).toBe(475);
    expect(overlay.props.y + overlay.props.height).toBe(300);
    expect(host.focused()).toBe(root);
  });

  test("a long press on a space, or on an empty field, places the caret and offers Paste and Select all", async () => {
    const { root, field, labels } = await setup({ defaultValue: "hello  world" });
    fakeTimers();
    await longPress(root, 56);
    expect(field().selection()).toEqual({ anchor: 6, focus: 6 });
    expect(field().handles()).toBeNull();
    expect(labels()).toEqual(["Paste", "Select all"]);
    const empty = await setup({ defaultValue: "" });
    await longPress(empty.root, 50);
    expect(empty.labels()).toEqual(["Paste"]);
  });

  test("the menu steps aside while a finger is down, and follows a handle drag", async () => {
    const { root, field, labels } = await setup({ defaultValue: "hello big world" });
    fakeTimers();
    await longPress(root, 73);
    // Grab the end handle (at x 90, below the line) and drag it to the end of "world".
    root.pointerDown(90, 40, touch);
    flush();
    expect(labels()).toEqual([]);
    root.pointerMove(150, 40);
    root.pointerUp(150, 40);
    await settle();
    expect(field().selection()).toEqual({ anchor: 6, focus: 15 });
    expect(labels()).toEqual(["Cut", "Copy", "Paste", "Select all"]);
  });

  test("a key or a tap elsewhere moves the selection: menu and handles go; a tap on the selection brings the menu back", async () => {
    const { root, host, field, labels } = await setup({ defaultValue: "hello big world" });
    fakeTimers();
    await longPress(root, 73);
    host.keyDown("ArrowRight", { shift: true });
    await settle();
    expect(labels()).toEqual([]);
    expect(field().handles()).toBeNull();
    await longPress(root, 73);
    expect(labels()).not.toEqual([]);
    root.click(21, 10, touch);
    await settle();
    expect(labels()).toEqual([]);
    expect(field().selection()).toEqual({ anchor: 2, focus: 2 });
    await longPress(root, 73);
    // A tap away from the selection (and from its handles' reach).
    root.click(11, 10, touch);
    await settle();
    expect(labels()).toEqual([]);
    expect(field().selection()).toEqual({ anchor: 1, focus: 1 });
    await longPress(root, 73);
    host.keyDown("Escape");
    // Editing ended: the menu went with it.
    await settle();
    expect(labels()).toEqual([]);
  });

  test("a tap on the selection brings the menu back after it was closed", async () => {
    const { root, host, field, labels } = await setup({ defaultValue: "hello big world" });
    fakeTimers();
    await longPress(root, 73);
    // A press outside the menu (on the field, here on the selection) closes it; the tap's release brings it back.
    host.pressOutside();
    await settle();
    expect(labels()).toEqual([]);
    root.click(75, 10, touch);
    await settle();
    expect(field().selection()).toEqual({ anchor: 6, focus: 9 });
    expect(labels()).toEqual(["Cut", "Copy", "Paste", "Select all"]);
    expect(host.focused()).toBe(root);
  });

  test("Copy, then Paste over a caret, through the menu", async () => {
    const { root, field, item, host } = await setup({ defaultValue: "hello big world" });
    fakeTimers();
    await longPress(root, 73);
    item("Copy").press();
    await settle();
    expect(host.clipboardData.text).toBe("big");
    expect(host.focused()).toBe(root);
    expect(field().editing()).toBe(true);
    await longPress(root, 151);
    item("Paste").press();
    await settle();
    await settle();
    expect(field().value()).toBe("hello big worldbig");
  });
});
