import { afterEach, describe, expect, test, vi } from "vitest";
import { createRoot, createSignal, flush } from "solid-js";
import { View, type ElementNode } from "@solidtv/solid";
import { mountWithPointer } from "../../../../test/pointer";
import { Toggle, createToggle, type ToggleProps } from "./Toggle";

const enter = (el: ElementNode) => (el.onEnter as Function).call(el, {}, el, el);

test("uncontrolled toggle flips on Enter and announces its state", () => {
  const onPressedChange = vi.fn();
  const el = createRoot(() => <Toggle label="Subtitles" onPressedChange={onPressedChange} />) as unknown as ElementNode;
  expect(el.announce).toBe("Subtitles, off");
  enter(el);
  flush();
  expect(onPressedChange).toHaveBeenLastCalledWith(true);
  expect(el.states.has("$pressed")).toBe(true);
  expect(el.announce).toBe("Subtitles, on");
});

test("controlled toggle only changes through its owner", () => {
  const [pressed, setPressed] = createSignal(false);
  const onPressedChange = vi.fn();
  const el = createRoot(() => <Toggle pressed={pressed()} onPressedChange={onPressedChange} />) as unknown as ElementNode;
  enter(el);
  flush();
  expect(onPressedChange).toHaveBeenLastCalledWith(true);
  expect(el.states.has("$pressed")).toBe(false);
  setPressed(true);
  flush();
  expect(el.states.has("$pressed")).toBe(true);
});

test("disabled toggle ignores Enter", () => {
  const onPressedChange = vi.fn();
  const el = createRoot(() => <Toggle disabled onPressedChange={onPressedChange} />) as unknown as ElementNode;
  enter(el);
  expect(onPressedChange).not.toHaveBeenCalled();
  expect(el.skipFocus).toBe(true);
});

test("createToggle starts from defaultPressed", () => {
  const [pressed, toggle] = createRoot(() => createToggle({ defaultPressed: true }));
  expect(pressed()).toBe(true);
  toggle();
  flush();
  expect(pressed()).toBe(false);
});

describe("pointer", () => {
  let pointer: ReturnType<typeof mountWithPointer>;
  afterEach(() => pointer.cleanup());

  const mount = (props: ToggleProps) => {
    let a!: ElementNode;
    let b!: ElementNode;
    pointer = mountWithPointer(() => (
      <View width={400} height={100}>
        <Toggle ref={a} width={100} height={100} />
        <Toggle ref={b} x={200} width={100} height={100} {...props} />
      </View>
    ));
    return { a, b };
  };

  test("the remote's Enter flips it through the focus manager too", async () => {
    const onPressedChange = vi.fn();
    const { b } = mount({ onPressedChange });
    await pointer.focus(b);
    await pointer.key("Enter", 13);
    expect(onPressedChange).toHaveBeenLastCalledWith(true);
  });

  test("hover moves focus to the toggle", async () => {
    const { a, b } = mount({});
    await pointer.focus(a);
    await pointer.move(250, 50);
    expect(pointer.active()).toBe(b);
  });

  test("click flips the toggle, as Enter does", async () => {
    const onPressedChange = vi.fn();
    const { b } = mount({ label: "Subtitles", onPressedChange });
    await pointer.move(250, 50);
    await pointer.click(250, 50);
    expect(onPressedChange).toHaveBeenLastCalledWith(true);
    expect(b.states.has("$pressed")).toBe(true);
    await pointer.click(250, 50);
    expect(onPressedChange).toHaveBeenLastCalledWith(false);
    expect(b.announce).toBe("Subtitles, off");
  });

  test("a disabled toggle ignores hover and click", async () => {
    const onPressedChange = vi.fn();
    const { a } = mount({ disabled: true, onPressedChange });
    await pointer.focus(a);
    await pointer.move(250, 50);
    await pointer.click(250, 50);
    expect(pointer.active()).toBe(a);
    expect(onPressedChange).not.toHaveBeenCalled();
  });
});
