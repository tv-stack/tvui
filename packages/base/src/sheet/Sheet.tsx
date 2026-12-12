import { omit, type Element } from "solid-js";
import { sheetRect, type SheetSide } from "@tvui-kit/core/overlay";
import { type OmitProps, useViewport } from "../host";
import { Layer, OverlayProvider } from "../overlay";
import { DIALOG_OWN, createDialogState, type DialogProps } from "../dialog";

export interface SheetProps extends OmitProps<DialogProps, "x" | "y" | "width" | "height" | "top" | "margin" | "entrance"> {
  /** The edge it slides in from. Default `"right"`. */
  side?: SheetSide;
  /** Its width (left, right) or height (top, bottom). Default 640 across, 400 down. */
  size?: number;
}

/**
 * An unstyled sheet: a panel along one edge of the stage, the whole of it, over a scrim. Like a
 * {@link Dialog} it takes the focus, keeps the arrows in, and closes on Back or a press outside it;
 * with a `motion` it slides in from its edge and back out.
 */
export function Sheet(props: SheetProps): Element {
  const viewport = useViewport();
  const state = createDialogState(props);
  const rest = omit(props as SheetProps & DialogProps, ...DIALOG_OWN, "side", "size");
  const side = () => props.side ?? "right";
  const size = () => props.size ?? (side() === "left" || side() === "right" ? 640 : 400);
  const rect = () => sheetRect(side(), size(), viewport());
  // Where it slides from: its own depth past the edge, inside its area.
  const offset = () => {
    if (state.presence.shown() || !props.motion) return { x: 0, y: 0 };
    const r = rect();
    const s = side();
    return { x: s === "left" ? -r.width : s === "right" ? r.width : 0, y: s === "top" ? -r.height : s === "bottom" ? r.height : 0 };
  };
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
            offset={offset()}
            scrim={props.scrim === false ? "#00000000" : (props.scrim ?? "#000000b3")}
            scrimAlpha={state.presence.shown() ? 1 : 0}
            scrimTransition={motion()}
            active={state.disclosure.open()}
            returnFocusTo={state.returnFocusTo}
            trap={props.trap ?? true}
            announce={announce()}
            onBack={() => state.close("back")}
            onPressOutside={() => state.close("outside")}
            transition={props.motion ? { x: motion(), y: motion(), ...props.transition } : props.transition}
          >
            {props.children}
          </Layer>
        </OverlayProvider>
      )}
    </>
  );
}
