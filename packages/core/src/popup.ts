// Where a popup (a menu, a submenu) goes next to what opened it: on the side asked for when it
// fits on the stage, else on the other side, and always inside the stage. Plain functions, no Solid.

export type PopupSide = "bottom" | "top" | "right" | "left";
export type PopupAlign = "start" | "end";
/** The side of the anchor the popup opens on, and which edge of the anchor it lines up with. */
export type PopupPlacement = `${PopupSide}-${PopupAlign}`;

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PopupRequest {
  /** What it opens from, on the stage: a node's bounds, or a point (width and height 0). */
  anchor: Rect;
  /** The popup's size. */
  size: { width: number; height: number };
  /** The stage, from its top-left corner. */
  stage: { width: number; height: number };
  /** Default `"bottom-start"`. */
  placement?: PopupPlacement;
  /** Space between the anchor and the popup. Default 0. */
  offset?: number;
  /** Space kept between the popup and the stage's edges. Default 0. */
  margin?: number;
}

const OPPOSITE: Record<PopupSide, PopupSide> = { bottom: "top", top: "bottom", right: "left", left: "right" };

/** The popup's top-left corner on the stage, and the placement it ended up with. */
export function placePopup({ anchor, size, stage, placement = "bottom-start", offset = 0, margin = 0 }: PopupRequest): {
  x: number;
  y: number;
  placement: PopupPlacement;
} {
  let [side, align] = placement.split("-") as [PopupSide, PopupAlign];
  const vertical = side === "bottom" || side === "top";
  // Room on each side of the anchor, along the main axis.
  const room = (s: PopupSide) =>
    s === "bottom"
      ? stage.height - margin - (anchor.y + anchor.height + offset)
      : s === "top"
        ? anchor.y - offset - margin
        : s === "right"
          ? stage.width - margin - (anchor.x + anchor.width + offset)
          : anchor.x - offset - margin;
  const need = vertical ? size.height : size.width;
  if (room(side) < need && room(OPPOSITE[side]) > room(side)) side = OPPOSITE[side];
  // The cross axis: line up with the anchor's start or end edge, flipping when that overflows.
  const crossStart = vertical ? anchor.x : anchor.y;
  const crossEnd = vertical ? anchor.x + anchor.width : anchor.y + anchor.height;
  const crossSize = vertical ? size.width : size.height;
  const crossStage = vertical ? stage.width : stage.height;
  const at = (a: PopupAlign) => (a === "start" ? crossStart : crossEnd - crossSize);
  if (align === "start" && at("start") + crossSize > crossStage - margin && at("end") >= margin) align = "end";
  else if (align === "end" && at("end") < margin && at("start") + crossSize <= crossStage - margin) align = "start";
  let main =
    side === "bottom"
      ? anchor.y + anchor.height + offset
      : side === "top"
        ? anchor.y - offset - size.height
        : side === "right"
          ? anchor.x + anchor.width + offset
          : anchor.x - offset - size.width;
  let cross = at(align);
  const clamp = (v: number, length: number, total: number) => Math.max(margin, Math.min(v, total - margin - length));
  main = clamp(main, need, vertical ? stage.height : stage.width);
  cross = clamp(cross, crossSize, crossStage);
  return vertical ? { x: cross, y: main, placement: `${side}-${align}` } : { x: main, y: cross, placement: `${side}-${align}` };
}
