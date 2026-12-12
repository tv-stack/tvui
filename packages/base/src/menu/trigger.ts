import { createSignal, type Accessor } from "solid-js";
import { useBounds, type HostKeyEvent, type HostNode, type HostPointerEvent, type HostPointerUpEvent } from "../host";
import type { MenuProps } from "./Menu";

/** How long a finger rests on a context-menu trigger before the menu opens, in milliseconds. */
export const MENU_LONG_PRESS = 500;

export interface MenuTriggerOptions {
  /** Keys that open the menu from the trigger. Default `["ContextMenu"]` (a keyboard's Menu key); Shift+F10 always does. */
  keys?: readonly string[];
}

/** Props for the Focusable (or Button) that opens a menu. Spread them on it. */
export interface MenuTriggerProps {
  ref: (node: HostNode) => void;
  onPress?: () => void;
  onKeyDown: (e: HostKeyEvent) => boolean;
  onContextMenu?: (e: HostPointerEvent) => boolean;
  onPointerDown?: (e: HostPointerEvent) => boolean;
  onPointerMove?: (e: HostPointerEvent) => boolean;
  onPointerUp?: (e: HostPointerUpEvent) => void;
}

export interface MenuTrigger {
  open: Accessor<boolean>;
  /** Opens the menu: beside the trigger, or at a point on the stage. */
  show(at?: { x: number; y: number }): void;
  close(): void;
  /** For a menu button: OK, a click or a tap opens the menu beside it. */
  button: MenuTriggerProps;
  /**
   * For anything with a menu of its own (a poster, a row): a right click opens the menu at the
   * pointer, a long press by touch at the finger, the Menu key (and Shift+F10) beside it. Pass the
   * node's own `onPress`: a tap that is not a long press still calls it.
   */
  context(onPress?: () => void): MenuTriggerProps;
  /** The {@link Menu}'s `open`, `onClose`, `anchor`, `x` and `y`. Spread them on it. */
  menu: Pick<MenuProps, "open" | "onClose" | "anchor" | "x" | "y">;
}

/**
 * The open state of a menu and the props that open it, for a menu button or for a context menu on
 * any focus stop. Call it inside a component.
 */
export function createMenuTrigger(options: MenuTriggerOptions = {}): MenuTrigger {
  const bounds = useBounds();
  const [open, setOpen] = createSignal(false);
  const [point, setPoint] = createSignal<{ x: number; y: number } | undefined>();
  // Set by the ref, while the trigger is being made.
  const [anchor, setAnchor] = createSignal<HostNode | undefined>(undefined, { ownedWrite: true });
  let node: HostNode | undefined;
  const ref = (n: HostNode) => {
    node = n;
    setAnchor(() => n);
  };
  const show = (at?: { x: number; y: number }) => {
    setPoint(at);
    setOpen(true);
  };
  const close = () => setOpen(false);
  const keys = () => options.keys ?? ["ContextMenu"];
  const onKeyDown = (e: HostKeyEvent) => {
    if (!keys().includes(e.key) && !(e.key === "F10" && e.shift)) return false;
    show();
    return true;
  };
  /** A point in the node's coordinates on the stage. */
  const onStage = (e: { x: number; y: number }) => {
    const b = node ? bounds(node) : null;
    return b ? { x: b.x + e.x, y: b.y + e.y } : undefined;
  };

  return {
    open,
    show,
    close,
    button: { ref, onPress: () => show(), onKeyDown },
    context(onPress) {
      let timer: ReturnType<typeof setTimeout> | undefined;
      let start = { x: 0, y: 0 };
      let fired = false;
      return {
        ref,
        onKeyDown,
        onContextMenu: (e) => {
          show(onStage(e));
          return true;
        },
        // A touch is taken, to tell a long press from a tap; a mouse press stays a click.
        onPointerDown: (e) => {
          if (e.pointerType !== "touch") return false;
          fired = false;
          start = { x: e.x, y: e.y };
          clearTimeout(timer);
          timer = setTimeout(() => {
            fired = true;
            timer = undefined;
            show(onStage(start));
          }, MENU_LONG_PRESS);
          return true;
        },
        onPointerMove: (e) => {
          if (timer && Math.hypot(e.x - start.x, e.y - start.y) > 12) {
            clearTimeout(timer);
            timer = undefined;
          }
          return false;
        },
        onPointerUp: (e) => {
          const tap = !!timer && !e.canceled;
          clearTimeout(timer);
          timer = undefined;
          if (tap && !fired) onPress?.();
        },
      };
    },
    menu: {
      get open() {
        return open();
      },
      onClose: close,
      get anchor() {
        return anchor();
      },
      get x() {
        return point()?.x;
      },
      get y() {
        return point()?.y;
      },
    },
  };
}
