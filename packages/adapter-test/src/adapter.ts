import { createSignal, flush, mapArray, onCleanup, type Accessor, type Element } from "solid-js";
import type { Direction } from "@tvui-kit/core";
import type { HostAdapter, PointerOptions } from "@tvui-kit/base";
import { TestNode, type TestNodeKind } from "./node";

/** The test adapter plus what a test reads and drives: focus, keys, speech and pointer calls. */
export interface TestHost extends HostAdapter {
  focused: Accessor<TestNode | null>;
  setFocused(node: TestNode | null): void;
  /** Everything `announce` was asked to speak, in order. */
  spoken: string[];
  /** The options of every `usePointer` call. */
  pointers: PointerOptions[];
  /** A remote key: Enter presses the focused node; an arrow moves focus in the nearest list along it. */
  key(key: "enter" | Direction): boolean;
}

/** A fresh test adapter; each test gets its own focus and speech. */
export function createTestHost(): TestHost {
  const [focused, setFocusedSignal] = createSignal<TestNode | null>(null);
  const setFocused = (node: TestNode | null) => {
    const previous = focused();
    if (previous === node) return;
    setFocusedSignal(() => node);
    // Tests read focus right after a key: settle the write now, as a real focus engine does.
    flush();
    previous?.props.onFocusChange?.(false);
    node?.props.onFocusChange?.(true);
  };

  const node = (kind: TestNodeKind) => (props: Record<string, any>) => {
    const created = new TestNode(kind, props, host, () => props.children);
    if (typeof props.ref === "function") props.ref(created);
    if (props.autofocus) queueMicrotask(() => created.focus());
    // A focused node that unmounts drops focus, after the cleanup: Solid refuses writes inside one.
    onCleanup(() => queueMicrotask(() => {
      const current = focused();
      if (current && created.contains(current)) setFocused(null);
    }));
    return created as unknown as Element;
  };

  const host: TestHost = {
    name: "test",
    Box: node("box"),
    Text: node("text"),
    Focusable: node("focusable"),
    List: node("list"),
    VirtualList: (props) => {
      // Every item is mounted: there is no screen to fill, so no window to keep.
      const items = mapArray(
        () => props.each || [],
        (item, index) => props.children(() => item, index),
      );
      const created = new TestNode("virtual", props as Record<string, any>, host, items);
      if (typeof (props as { ref?: unknown }).ref === "function") (props as { ref: (n: TestNode) => void }).ref(created);
      if (props.autofocus) queueMicrotask(() => created.focus());
      return created as unknown as Element;
    },
    usePointer(options) {
      host.pointers.push(options);
    },
    announce(message) {
      host.spoken.push(message);
    },
    focus(target) {
      (target as TestNode).focus();
    },
    focused,
    setFocused,
    spoken: [],
    pointers: [],
    key(key) {
      const current = focused();
      if (!current) return false;
      if (key === "enter") {
        current.press();
        return true;
      }
      for (let n = current.parent; n; n = n.parent) if (n.move(key)) return true;
      return false;
    },
  };
  return host;
}
