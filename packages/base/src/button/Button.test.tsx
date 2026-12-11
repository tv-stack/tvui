import { afterEach, describe, expect, test, vi } from "vitest";
import { createRoot, createSignal, flush } from "solid-js";
import { View, type ElementNode } from "@solidtv/solid";
import { mountWithPointer } from "../../../../test/pointer";
import { Button } from "./Button";

const enter = (el: ElementNode) => (el.onEnter as Function).call(el, {}, el, el);

test("Enter calls onPress and is consumed", () => {
  const onPress = vi.fn();
  const el = createRoot(() => <Button label="Play" onPress={onPress} />) as unknown as ElementNode;
  expect(enter(el)).toBe(true);
  expect(onPress).toHaveBeenCalledOnce();
  expect(el.announce).toBe("Play");
  expect(el.skipFocus).toBe(false);
});

test("disabled ignores Enter, skips focus and sets $disabled, reactively", () => {
  const onPress = vi.fn();
  const [disabled, setDisabled] = createSignal(true);
  const el = createRoot(() => <Button disabled={disabled()} onPress={onPress} />) as unknown as ElementNode;
  enter(el);
  expect(onPress).not.toHaveBeenCalled();
  expect(el.skipFocus).toBe(true);
  expect(el.states.has("$disabled")).toBe(true);

  setDisabled(false);
  flush();
  enter(el);
  expect(onPress).toHaveBeenCalledOnce();
  expect(el.skipFocus).toBe(false);
  expect(el.states.has("$disabled")).toBe(false);
});

describe("pointer", () => {
  let pointer: ReturnType<typeof mountWithPointer>;
  afterEach(() => pointer.cleanup());

  const mount = (props: { disabled?: boolean; onPress?: () => void }) => {
    let a!: ElementNode;
    let b!: ElementNode;
    pointer = mountWithPointer(() => (
      <View width={400} height={100}>
        <Button ref={a} width={100} height={100} />
        <Button ref={b} x={200} width={100} height={100} {...props} />
      </View>
    ));
    return { a, b };
  };

  test("hover moves focus to the button under the pointer", async () => {
    const { a, b } = mount({});
    await pointer.focus(a);
    await pointer.move(250, 50);
    expect(pointer.active()).toBe(b);
    expect(b.states.has("$focus")).toBe(true);
  });

  test("click presses the button, as Enter does", async () => {
    const onPress = vi.fn();
    const { b } = mount({ onPress });
    await pointer.move(250, 50);
    await pointer.click(250, 50);
    expect(onPress).toHaveBeenCalledOnce();
    expect(pointer.active()).toBe(b);
  });

  test("a disabled button ignores hover and click", async () => {
    const onPress = vi.fn();
    const { a } = mount({ disabled: true, onPress });
    await pointer.focus(a);
    await pointer.move(250, 50);
    expect(pointer.active()).toBe(a);
    await pointer.click(250, 50);
    expect(onPress).not.toHaveBeenCalled();
  });

  test("usePointer({ enabled }) turns the pointer off and on at runtime", async () => {
    const [enabled, setEnabled] = createSignal(false);
    let a!: ElementNode;
    let b!: ElementNode;
    pointer = mountWithPointer(
      () => (
        <View width={400} height={100}>
          <Button ref={a} width={100} height={100} />
          <Button ref={b} x={200} width={100} height={100} />
        </View>
      ),
      { enabled },
    );
    await pointer.focus(a);
    await pointer.move(250, 50);
    expect(pointer.active()).toBe(a);
    setEnabled(true);
    flush();
    await pointer.move(260, 50);
    expect(pointer.active()).toBe(b);
    setEnabled(false);
    flush();
    await pointer.move(50, 50);
    expect(pointer.active()).toBe(b);
  });
});
