/** @jsxImportSource @solidtv/solid */
// The overlay extension: content drawn above the whole app (menus, popovers), and where a node is
// on the stage. Opt-in: `createRendererWith([overlay], options, target)`.
import { omit, onCleanup, runWithOwner, type Element } from "solid-js";
import { Config, ElementNode, activeElement, insertNode, rootNode } from "@solidtv/solid";
import type { FocusScopeProps, HostAdapterExtension, HostLayout, OverlayProps } from "@tvui-kit/base";
import { Box } from "./host";
import { toHostKey, type KeyLike } from "./text";

const ratio = () => Config.rendererOptions?.deviceLogicalPixelRatio || 1;

/** Above any zIndex an app is likely to use. */
const OVERLAY_Z = 100000;

/** Is the stage point (x, y) inside `node`'s drawn box? */
const inside = (node: ElementNode, x: number, y: number) => {
  const b = bounds(node);
  return x >= b.x && x <= b.x + b.width && y >= b.y && y <= b.y + b.height;
};

/** Where `node` is on the stage, in stage pixels, as last laid out. */
export function bounds(node: unknown): HostLayout {
  const n = node as ElementNode;
  return { x: (n.lng.absX as number) || 0, y: (n.lng.absY as number) || 0, width: n.width || 0, height: n.height || 0 };
}

/**
 * Leaves an empty node where it is rendered, and puts its content on the app's top node instead, at
 * stage coordinates and on top of everything: drawn last, and hit first by the pointer. A press
 * elsewhere calls `onPressOutside`.
 */
export function Overlay(props: OverlayProps): Element {
  let anchor: ElementNode | undefined;
  let disposed = false;
  const layer = (
    <view
      x={props.x ?? 0}
      y={props.y ?? 0}
      width={props.width ?? 0}
      height={props.height ?? 0}
      zIndex={OVERLAY_Z + (props.layer ?? 0)}
      // The pointer's hit test passes over a node that skips focus: an inert overlay lets presses through.
      skipFocus={!!props.inert}
    >
      {props.children}
    </view>
  ) as unknown as ElementNode;

  // Attached once the anchor is in the tree: up from it to the app's top node.
  const attach = (tries: number) => {
    if (disposed) return;
    const start = (props.anchor as ElementNode | undefined) ?? anchor;
    let top = start;
    while (top?.parent) top = top.parent;
    if (!top || top === start) {
      // Not in a tree yet.
      if (tries > 0) queueMicrotask(() => attach(tries - 1));
      return;
    }
    insertNode(top, layer);
    if (props.onMount) runWithOwner(null, () => props.onMount?.());
  };
  // An overlay anchored to a node already in the tree goes on at once: its content can take focus.
  if (props.anchor) attach(0);
  if (!layer.parent) queueMicrotask(() => attach(3));

  const outside = (clientX: number, clientY: number) => {
    if (!props.onPressOutside || !layer.parent) return;
    if (!inside(layer, clientX / ratio(), clientY / ratio())) runWithOwner(null, () => props.onPressOutside?.());
  };
  const onMouseDown = (e: MouseEvent) => outside(e.clientX, e.clientY);
  const onTouchStart = (e: TouchEvent) => {
    const t = e.changedTouches[0];
    if (t) outside(t.clientX, t.clientY);
  };
  const listen = typeof window !== "undefined" && typeof window.addEventListener === "function";
  if (listen) {
    window.addEventListener("mousedown", onMouseDown, true);
    window.addEventListener("touchstart", onTouchStart, { capture: true, passive: true });
  }
  onCleanup(() => {
    disposed = true;
    if (listen) {
      window.removeEventListener("mousedown", onMouseDown, true);
      window.removeEventListener("touchstart", onTouchStart, true);
    }
    const parent = layer.parent;
    if (parent) {
      parent.removeChild(layer);
      layer.destroy();
    }
  });
  return (<view ref={(n: ElementNode) => (anchor = n)} width={0} height={0} skipFocus />) as unknown as Element;
}

const ARROWS = new Set(["Left", "Right", "Up", "Down"]);

/**
 * A box that holds focus for a layer: the focus manager bubbles a key up the focus path, so its
 * `onKeyPress` hears every key the nodes inside it left, and with `trap` it keeps the arrows (a
 * list at its end would otherwise hand them on). Focus entering or leaving it reaches
 * `onFocusChanged`, as on every node of the focus path.
 */
export function FocusScope(props: FocusScopeProps): Element {
  const rest = omit(props, "trap", "onKeyDown", "onFocusWithin", "onKeyPress", "onFocusChanged");
  return (
    <Box
      {...rest}
      onKeyPress={function (this: ElementNode, e: unknown, mapped?: string, ...args: unknown[]) {
        if ((props.onKeyPress as Function | undefined)?.call(this, e, mapped, ...args)) return true;
        if (props.onKeyDown && e && runWithOwner(null, () => props.onKeyDown!(toHostKey(e as KeyLike))) === true) {
          (e as { preventDefault?: () => void }).preventDefault?.();
          return true;
        }
        return !!props.trap && ARROWS.has(mapped ?? "");
      }}
      onFocusChanged={function (this: ElementNode, hasFocus: boolean, ...args: unknown[]) {
        (props.onFocusChanged as Function | undefined)?.call(this, hasFocus, ...args);
        if (props.onFocusWithin) runWithOwner(null, () => props.onFocusWithin!(hasFocus));
      }}
    />
  );
}

/** The stage's size: the app's top node, else the renderer's options. */
export function viewport(): { width: number; height: number } {
  const options = Config.rendererOptions as { appWidth?: number; appHeight?: number } | undefined;
  return {
    width: rootNode?.width || options?.appWidth || 1920,
    height: rootNode?.height || options?.appHeight || 1080,
  };
}

/** The focused node, or null. */
export const activeNode = () => activeElement() ?? null;

/**
 * Adds `Overlay` and `bounds` (what an Input's menus and token previews draw with), and
 * `FocusScope`, `viewport` and `activeNode` (what dialogs, sheets, popovers, tooltips and
 * notifications add to them).
 */
export const overlay: HostAdapterExtension = (adapter) => ({ ...adapter, Overlay, bounds, FocusScope, viewport, activeNode });
