// The focus-visible extension: while the mouse, a finger or a pointer remote is in use, the focused item
// draws without its focus look (its `$focus` style: the ring, a focused fill or text), and the next key
// shows it again. Focus itself stays where it is: the item keeps the focus, each list keeps its
// selection, and the key goes on from there. Hover keeps its own look, on the focused item too. Opt-in,
// with the pointer: `createRendererWith([focusVisible], options, target)`, from
// `@tvui-kit/adapter-solidtv/focus-visible`. Without a pointer (`usePointer`), nothing of it runs.
import { createEffect, createRoot, createSignal, runWithOwner } from "solid-js";
import type { HostAdapterExtension } from "@tvui-kit/base";
import { Config, activeElement, type ElementNode } from "@solidtv/solid";
import { pointerExtension } from "./pointer-extension";

/** The keys that only change another key or the wheel (Shift with the wheel scrolls a row): they keep the pointer's mode. */
const MODIFIER = /^(Shift|Control|Alt|Meta|CapsLock)$/;

// Whether the focus look shows: what `focusVisible()` of the adapter reads, for the components that
// draw a focus look from their own focus state (`useFocusVisible`).
const [visible, setVisible] = createSignal(true, { ownedWrite: true });

const listen = pointerExtension(() => {
  const key = Config.focusStateKey;
  // The focused node whose look is hidden; the pointer is in use while there is one, or none has focus.
  let hidden: ElementNode | undefined;
  let pointing = false;
  let last = "";
  const hide = (node: ElementNode | undefined) => {
    if (!node?.states.has(key)) return;
    hidden = node;
    node.states.remove(key);
  };
  const point = () => {
    pointing = true;
    setVisible(false);
    hide(activeElement() as ElementNode | undefined);
  };
  const onMove = (e: MouseEvent) => {
    // A move the browser sends without one (a scroll, a layout) is not the mouse in use.
    const at = `${e.clientX},${e.clientY}`;
    if (at === last) return;
    last = at;
    point();
  };
  const onKey = (e: KeyboardEvent) => {
    if (!pointing || e.isTrusted === false || MODIFIER.test(e.key)) return;
    pointing = false;
    setVisible(true);
    // Back on the item that has the focus, before the key moves it on.
    if (hidden && hidden === activeElement() && !hidden.states.has(key)) hidden.states.add(key);
    hidden = undefined;
  };
  // Focus that moves while the pointer is in use (a click, a screen that opens) lands without its look.
  const dispose = runWithOwner(null, () =>
    createRoot((dispose) => {
      createEffect(activeElement, (node) => {
        if (pointing) hide(node as ElementNode | undefined);
      });
      return dispose;
    }),
  );
  const listeners: [string, EventListener][] = [
    ["mousemove", onMove as EventListener],
    ["mousedown", point],
    ["touchstart", point],
    ["wheel", point],
    ["keydown", onKey as EventListener],
  ];
  for (const [type, fn] of listeners) window.addEventListener(type, fn, { capture: true, passive: true });
  return () => {
    for (const [type, fn] of listeners) window.removeEventListener(type, fn, true);
    dispose();
    setVisible(true);
    if (hidden && hidden === activeElement()) hidden.states.add(key);
    hidden = undefined;
  };
});

/**
 * Hides the focus look while the pointer is in use, and shows it again at the next key (put it in the
 * renderer's extensions; it runs while the adapter's pointer is on). The focused item keeps the focus:
 * only the look goes, the way a browser shows `:focus-visible` to keys alone. The adapter takes the
 * `$focus` style off the focused node, and its `focusVisible()` turns `false`, so a component that
 * draws a focus look from its own focus state hides it too (`useFocusVisible`).
 */
export const focusVisible: HostAdapterExtension = (adapter) => ({ ...listen(adapter), focusVisible: visible });
