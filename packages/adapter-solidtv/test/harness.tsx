// Test harness for the adapter. `host` renders kit components with the solidtv adapter and returns
// the ElementNode they made. `mountWithPointer`, for pointer input, runs the real useMouse (through usePointer) and the focus
// manager against a stubbed window and document, on a tree laid out here instead of by a renderer.
import { vi } from "vitest";
import { children, createComponent, createRenderEffect, createRoot, flush, type Element } from "solid-js";
import { Config, ElementNode, activeElement, type KeyEventTarget } from "@solidtv/solid";
import { useFocusManager } from "@solidtv/solid/primitives";
import { HostProvider, type PointerOptions } from "@tvui-kit/base";
import { solidtv } from "../src";
import { usePointer } from "../src/pointer";

class KeyboardEventStub extends Event {
  key: string;
  keyCode: number;
  constructor(type: string, init: { key?: string; keyCode?: number } = {}) {
    super(type);
    this.key = init.key ?? "";
    this.keyCode = init.keyCode ?? 0;
  }
}

const stage = { root: { w: 1920, h: 1080 } };

/** Sets absolute positions the way a layout pass would: flex children in a line, others at their x/y. */
function layout(node: ElementNode, absX: number, absY: number): void {
  node.rendered = true;
  // A list scrolling into place reads the stage size and asks the renderer node for an animation.
  Object.assign(node.lng, { absX, absY, stage, animate: () => ({ start() {}, stop() {} }) });
  const vertical = node.flexDirection === "column";
  let offset = 0;
  for (const child of node.children) {
    if (!(child instanceof ElementNode)) continue;
    if (node.display === "flex") {
      layout(child, absX + (vertical ? 0 : offset), absY + (vertical ? offset : 0));
      offset += (vertical ? child.height : child.width) + (node.gap ?? 0);
    } else layout(child, absX + (child.x ?? 0), absY + (child.y ?? 0));
  }
}

const at = (type: string, x: number, y: number, extra: object = {}) =>
  Object.assign(new Event(type), { pageX: x, pageY: y, clientX: x, clientY: y }, extra);

/**
 * Renders `app` under the solidtv adapter (call it inside a root) and returns what it rendered.
 * The provider renders its children in a lazy memo; a renderer's insert observes it, and so does
 * the effect here, or Solid 2 would not update what is inside.
 */
function withHost(app: () => Element): unknown {
  const resolved = children(() =>
    createComponent(HostProvider, {
      adapter: solidtv,
      get children() {
        return app();
      },
    }),
  );
  createRenderEffect(resolved, () => {});
  return resolved();
}

/** Renders `app` under the solidtv adapter, in a root of its own, and returns its ElementNode. */
export function host(app: () => Element): ElementNode {
  return createRoot(() => withHost(app)) as ElementNode;
}

/** Mounts `app` with the focus manager and `usePointer`, and returns ways to drive the pointer. */
export function mountWithPointer(app: () => Element, options: Omit<PointerOptions, "root"> = {}) {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  const win = new EventTarget();
  const doc = new EventTarget() as EventTarget & { body: EventTarget };
  doc.body = doc; // keys useMouse sends to document.body reach the focus manager on document
  vi.stubGlobal("window", win);
  vi.stubGlobal("document", doc);
  vi.stubGlobal("KeyboardEvent", KeyboardEventStub);

  // Transitions jump to their end values: the stubbed renderer nodes run no animations.
  const animations = Config.animationsEnabled;
  Config.animationsEnabled = false;

  let dispose!: () => void;
  const root = createRoot((d) => {
    dispose = d;
    useFocusManager(undefined, doc as unknown as KeyEventTarget);
    const node = withHost(app) as unknown as ElementNode;
    usePointer({ ...options, root: node });
    return node;
  });
  flush(); // lets components that fill in their children in an effect (the virtual lists) do so
  layout(root, 0, 0);

  const settle = () => vi.advanceTimersByTimeAsync(600);
  return {
    root,
    active: () => activeElement(),
    /** Moves the pointer to (x, y) and waits out the hover throttle. */
    move: async (x: number, y: number) => {
      win.dispatchEvent(at("mousemove", x, y));
      await settle();
    },
    click: async (x: number, y: number) => {
      win.dispatchEvent(at("mousedown", x, y));
      win.dispatchEvent(at("click", x, y));
      await settle();
    },
    wheel: async (deltaX: number, deltaY: number) => {
      win.dispatchEvent(Object.assign(new Event("wheel"), { deltaX, deltaY }));
      await settle();
    },
    /** Presses and releases a remote key, through the focus manager. */
    key: async (key: string, keyCode: number) => {
      doc.dispatchEvent(new KeyboardEventStub("keydown", { key, keyCode }));
      doc.dispatchEvent(new KeyboardEventStub("keyup", { key, keyCode }));
      await settle();
    },
    focus: async (node: ElementNode) => {
      node.setFocus();
      await settle();
    },
    cleanup: () => {
      dispose();
      Config.animationsEnabled = animations;
      vi.useRealTimers();
      vi.unstubAllGlobals();
    },
  };
}
