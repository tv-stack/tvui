import { afterEach, describe, expect, test, vi } from "vitest";
import { View, type ElementNode } from "@solidtv/solid";
import { Input, type TextField } from "@tvui-kit/base";
import { Input as StyledInput } from "@tvui-kit/component";
import { measureText, openTextInput, toHostKey } from "../src";
import { mountWithPointer } from "./harness";

describe("toHostKey", () => {
  test("names keys, normalizes Back keys and composition", () => {
    expect(toHostKey({ key: "a", shiftKey: true })).toEqual({ key: "a", shift: true, ctrl: false, alt: false, meta: false, repeat: false });
    expect(toHostKey({ key: "GoBack" }).key).toBe("Back");
    expect(toHostKey({ key: "XF86Back" }).key).toBe("Back");
    expect(toHostKey({ keyCode: 461 }).key).toBe("Back");
    expect(toHostKey({ key: "Unidentified", keyCode: 37 }).key).toBe("ArrowLeft");
    expect(toHostKey({ key: "a", keyCode: 229 }).key).toBe("Process");
  });
});

test("measureText with no renderer or canvas estimates half the font size per character", () => {
  expect(measureText("", { fontSize: 20 })).toBe(0);
  expect(measureText("abcd", { fontSize: 20 })).toBe(40);
});

/** A stand-in for the DOM pieces openTextInput touches. */
class FakeElement extends EventTarget {
  style: Record<string, string> = {};
  attributes: Record<string, string> = {};
  type = "";
  value = "";
  readOnly = false;
  selectionStart = 0;
  selectionEnd = 0;
  focused = false;
  removed = false;
  constructor(public tagName: string) {
    super();
  }
  setAttribute(name: string, value: string) {
    this.attributes[name] = value;
  }
  setSelectionRange(start: number, end: number) {
    this.selectionStart = start;
    this.selectionEnd = end;
  }
  focus() {
    this.focused = true;
  }
  blur() {
    this.focused = false;
    this.dispatchEvent(new Event("blur"));
  }
  remove() {
    this.removed = true;
  }
}

describe("openTextInput", () => {
  let el: FakeElement;
  const fakeDocument = () => {
    const doc = Object.assign(new EventTarget(), {
      createElement: (tag: string) => (el = new FakeElement(tag.toUpperCase())),
      body: { appendChild: vi.fn() },
    });
    vi.stubGlobal("document", doc);
    return doc;
  };
  afterEach(() => vi.unstubAllGlobals());

  test("returns null without a DOM", () => {
    expect(openTextInput({ value: "", selectionStart: 0, selectionEnd: 0, onInput() {} })).toBeNull();
  });

  test("opens a focused hidden input with the value and selection, and reports what the platform types", () => {
    fakeDocument();
    const onInput = vi.fn();
    const handle = openTextInput({ value: "ab", selectionStart: 2, selectionEnd: 2, masked: true, inputMode: "numeric", onInput })!;
    expect(el.tagName).toBe("INPUT");
    expect(el.type).toBe("password");
    expect(el.attributes.inputmode).toBe("numeric");
    expect(el.attributes["aria-hidden"]).toBe("true");
    expect(el.style.opacity).toBe("0");
    expect(el.focused).toBe(true);
    expect([el.value, el.selectionStart]).toEqual(["ab", 2]);

    el.value = "abc";
    el.selectionStart = el.selectionEnd = 3;
    el.dispatchEvent(new Event("input"));
    expect(onInput).toHaveBeenLastCalledWith("abc", 3, 3, false);

    handle.update("xyz", 1, 2, { masked: false });
    expect([el.value, el.selectionStart, el.selectionEnd, el.type]).toEqual(["xyz", 1, 2, "text"]);
  });

  test("composition is reported as such and the field's updates wait for it", () => {
    fakeDocument();
    const onInput = vi.fn();
    const handle = openTextInput({ value: "", selectionStart: 0, selectionEnd: 0, onInput })!;
    el.dispatchEvent(new Event("compositionstart"));
    el.value = "k";
    el.dispatchEvent(new Event("input"));
    expect(onInput).toHaveBeenLastCalledWith("k", 0, 0, true);
    handle.update("", 0, 0);
    expect(el.value).toBe("k");
    el.value = "가";
    el.dispatchEvent(new Event("compositionend"));
    expect(onInput).toHaveBeenLastCalledWith("가", 0, 0, false);
  });

  test("a one-line input keeps Up and Down from moving its caret; a textarea does not", () => {
    fakeDocument();
    openTextInput({ value: "", selectionStart: 0, selectionEnd: 0, onInput() {} });
    const up = Object.assign(new Event("keydown", { cancelable: true }), { key: "ArrowUp" });
    el.dispatchEvent(up);
    expect(up.defaultPrevented).toBe(true);
    openTextInput({ value: "", selectionStart: 0, selectionEnd: 0, multiline: true, onInput() {} });
    expect(el.tagName).toBe("TEXTAREA");
    const down = Object.assign(new Event("keydown", { cancelable: true }), { key: "ArrowDown" });
    el.dispatchEvent(down);
    expect(down.defaultPrevented).toBe(false);
  });

  test("blur closes the session; close() removes the input without calling onClose twice", () => {
    fakeDocument();
    const onClose = vi.fn();
    openTextInput({ value: "", selectionStart: 0, selectionEnd: 0, onInput() {}, onClose });
    el.blur();
    expect(onClose).toHaveBeenCalledOnce();
    expect(el.removed).toBe(true);

    const handle = openTextInput({ value: "", selectionStart: 0, selectionEnd: 0, onInput() {}, onClose })!;
    handle.close();
    expect(el.removed).toBe(true);
    expect(onClose).toHaveBeenCalledOnce();
  });

  test("a press on the canvas does not take focus from the input", () => {
    const doc = fakeDocument();
    openTextInput({ value: "", selectionStart: 0, selectionEnd: 0, onInput() {} });
    const press = new Event("mousedown", { cancelable: true });
    Object.defineProperty(press, "target", { value: { tagName: "CANVAS" } });
    doc.dispatchEvent(press);
    expect(press.defaultPrevented).toBe(true);
  });
});

describe("Input through the focus manager and the pointer", () => {
  let pointer: ReturnType<typeof mountWithPointer>;
  afterEach(() => pointer.cleanup());

  const mount = (extra: object = {}) => {
    let field!: TextField;
    let node!: ElementNode;
    pointer = mountWithPointer(() => (
      <View width={800} height={200}>
        <Input
          ref={(el: ElementNode) => (node = el)}
          label="Name"
          width={400}
          fontSize={20}
          padding={0}
          defaultValue="hello world"
          fieldRef={(f) => (field = f)}
          {...extra}
        />
      </View>
    ));
    return { field: () => field, node: () => node };
  };

  test("keys reach the field: Enter edits, arrows move the caret instead of focus, Back stops", async () => {
    const { field, node } = mount();
    await pointer.focus(node());
    await pointer.key("Enter", 13);
    expect(field().editing()).toBe(true);
    await pointer.key("ArrowLeft", 37);
    await pointer.key("Backspace", 8);
    expect(field().value()).toBe("hello word");
    expect(pointer.active()).toBe(node());
    await pointer.key("GoBack", 461);
    expect(field().editing()).toBe(false);
  });

  test("a click focuses the field and puts the caret under the pointer", async () => {
    const { field, node } = mount();
    // 10 pixels a character (the estimate, at 20px): x 52 falls after "hello".
    await pointer.move(52, 10);
    await pointer.click(52, 10);
    expect(pointer.active()).toBe(node());
    expect(field().editing()).toBe(true);
    expect(field().selection()).toEqual({ anchor: 5, focus: 5 });
  });

  test("the styled Input's clear button is reached with Right and empties the field", async () => {
    let field!: TextField;
    pointer = mountWithPointer(() => <StyledInput label="Search" clearable defaultValue="dune" fieldRef={(f) => (field = f)} />);
    const frame = pointer.root.children[1] as ElementNode;
    await pointer.focus(frame.children[0] as ElementNode);
    await pointer.key("ArrowRight", 39);
    expect(pointer.active()?.announce).toBe("Clear");
    await pointer.key("Enter", 13);
    expect(field.value()).toBe("");
    expect(pointer.active()).toBe(frame.children[0]);
  });
});
