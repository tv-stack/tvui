import { children, createSignal, omit, untrack, type Element } from "solid-js";
import { centerRect, type CloseReason, type DisclosureProps } from "@tvui-kit/core/overlay";
import type { Color } from "@tvui-kit/core";
import { type OmitProps, useViewport, type HostLayout, type Motion } from "../host";
import { Layer, OverlayProvider, createDisclosure, createPresence, firstHostNode, type LayerProps, type OverlayControl } from "../overlay";

/** How a dialog comes in and goes: fades, grows from 95%, or slides down a little as it fades. */
export type DialogEntrance = "fade" | "scale" | "slide" | "none";

/** What a dialog's `trigger` gets: open it, and whether it is open. */
export interface DialogTriggerControl {
  open(): void;
  opened(): boolean;
}

export interface DialogProps
  extends
    DisclosureProps,
    OmitProps<
      LayerProps,
      "x" | "y" | "width" | "height" | "autoHeight" | "offset" | "active" | "onBack" | "onPressOutside" | "scrim" | "scrimAlpha" | "scrimTransition" | "announce" | "children"
    > {
  /** What opens it, drawn in place: a button that calls `open`. Optional: `open` can come from anywhere. */
  trigger?: (control: DialogTriggerControl) => Element;
  /** The panel's width. Default: its content's. */
  width?: number;
  /** The panel's height. Default: its content's (a column grows with it). */
  height?: number;
  /** Stage position of the panel. Default: centered. */
  x?: number;
  y?: number;
  /** Puts the panel this far from the stage's top, centered across, in place of centering it. */
  top?: number;
  /** Space kept free on every side of the stage: a larger panel is cut down to fit. Default 48. */
  margin?: number;
  /** Read when it opens, with `description`. */
  title?: string;
  description?: string;
  /** Back or Escape closes it. Default `true`. */
  closeOnBack?: boolean;
  /** A press on the scrim (outside the panel) closes it. Default `true`. */
  closeOnPressOutside?: boolean;
  /** Called before it closes, with why; return `false` to keep it open (unsaved changes). */
  onBeforeClose?: (reason: CloseReason) => boolean | void;
  /** Called once it has closed, with why. */
  onClose?: (reason: CloseReason) => void;
  /** The fill behind it, over the app; `false` for none (the app still takes no pointer). Default `"#000000b3"`. */
  scrim?: Color | false;
  /** The arrows cannot leave it. Default `true`. */
  trap?: boolean;
  /** Its enter and exit. Default: none, it shows at once. */
  motion?: Motion;
  /** Default `"fade"`, with a `motion`. */
  entrance?: DialogEntrance;
  children?: Element;
}

/**
 * Opens and closes a dialog-like overlay: what Dialog, AlertDialog and Sheet share. `close(reason)`
 * runs `closeOnBack`, `closeOnPressOutside` and `onBeforeClose` first.
 */
export function createDialogState(props: DialogProps) {
  const disclosure = createDisclosure({
    get open() {
      return props.open;
    },
    get defaultOpen() {
      return props.defaultOpen;
    },
    onOpenChange: (open, reason) => {
      props.onOpenChange?.(open, reason);
      if (!open) props.onClose?.(reason ?? "close");
    },
  });
  const presence = createPresence(disclosure.open, () => props.motion?.duration ?? 0);
  const close = (reason: CloseReason = "close") => {
    if (reason === "back" && props.closeOnBack === false) return;
    if (reason === "outside" && props.closeOnPressOutside === false) return;
    if (props.onBeforeClose?.(reason) === false) return;
    disclosure.set(false, reason);
  };
  const control: OverlayControl = { close };
  const trigger = children(() =>
    props.trigger?.({
      open: () => disclosure.set(true),
      opened: disclosure.open,
    }),
  );
  /** Where focus goes when it closes and nothing had focus as it opened (`defaultOpen`): the trigger. */
  const returnFocusTo = () => props.returnFocusTo?.() ?? firstHostNode(untrack(trigger));
  return { disclosure, presence, close, control, trigger: trigger as () => Element, returnFocusTo };
}

/** The props {@link Layer} takes from a dialog's own: everything a dialog does not use itself. */
export const DIALOG_OWN = [
  "open",
  "returnFocusTo",
  "defaultOpen",
  "onOpenChange",
  "trigger",
  "x",
  "y",
  "width",
  "height",
  "top",
  "margin",
  "title",
  "description",
  "closeOnBack",
  "closeOnPressOutside",
  "onBeforeClose",
  "onClose",
  "scrim",
  "motion",
  "entrance",
  "children",
] as const;

/**
 * An unstyled modal dialog: a panel centered above the app, over a scrim. It takes the remote's
 * focus when it opens (its first focusable), keeps the arrows inside, and closes on Back or Escape
 * and on a press outside it; focus then goes back to where it was. Content gets
 * {@link useOverlay}`().close()`. Open state is controlled with `open` or kept with `defaultOpen`.
 */
export function Dialog(props: DialogProps): Element {
  const viewport = useViewport();
  const state = createDialogState(props);
  const [size, setSize] = createSignal({ width: 0, height: 0 });
  const rest = omit(props, ...DIALOG_OWN);
  const rect = () => {
    const own = { width: props.width ?? size().width, height: props.height ?? size().height };
    const r = centerRect(own, viewport(), props.margin ?? 48, props.top);
    return { x: props.x ?? r.x, y: props.y ?? r.y, width: r.width, height: r.height };
  };
  const shown = () => state.presence.shown();
  const entrance = () => (props.motion ? (props.entrance ?? "fade") : "none");
  const motion = () => props.motion ?? { duration: 0 };
  const announce = () => [props.title, props.description].filter(Boolean).join(", ") || undefined;
  return (
    <>
      {state.trigger()}
      {state.presence.mounted() && (
        <OverlayProvider control={state.control}>
          <Layer
            direction="column"
            {...rest}
            x={rect().x}
            y={rect().y}
            width={rect().width}
            height={rect().height}
            autoHeight={props.height === undefined}
            offset={{ y: entrance() === "slide" && !shown() ? -40 : 0 }}
            onLayout={(l: HostLayout) => {
              setSize({ width: l.width, height: l.height });
              props.onLayout?.(l);
            }}
            scrim={props.scrim === false ? "#00000000" : (props.scrim ?? "#000000b3")}
            scrimAlpha={shown() ? 1 : 0}
            scrimTransition={motion()}
            active={state.disclosure.open()}
            returnFocusTo={state.returnFocusTo}
            trap={props.trap ?? true}
            announce={announce()}
            onBack={() => state.close("back")}
            onPressOutside={() => state.close("outside")}
            alpha={entrance() === "none" || shown() ? 1 : 0}
            scale={entrance() === "scale" && !shown() ? 0.95 : 1}
            transition={entrance() === "none" ? props.transition : { alpha: motion(), scale: motion(), y: motion(), ...props.transition }}
          >
            {props.children}
          </Layer>
        </OverlayProvider>
      )}
    </>
  );
}
