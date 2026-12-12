import type { Element } from "solid-js";
import type { Orientation } from "@tvui-kit/core";
import { HostList, HostVirtualList, type HostNode, type ListProps, type VirtualListProps } from "../host";

export type { ListProps, VirtualListProps, ListScroll } from "../host";

/**
 * A focus-managed list: its children sit in one line along `orientation`, and the arrow keys
 * along it move focus between them, skipping disabled ones. Lists nest: a vertical list of
 * horizontal lists is a grid of rails.
 */
export function List(props: ListProps) {
  return <HostList {...props} />;
}

/** A List that renders only the items near the selection, for long or endless lists. */
export function VirtualList<T>(props: VirtualListProps<T>) {
  return <HostVirtualList {...props} />;
}

/**
 * Where a container that scrolls a List (a rail, a grid, a settings list) lets a scroll bar draw:
 * the list, and the list's viewport in the container. See {@link ScrollBarFeature}.
 */
export interface ScrollBarSlot {
  /** The List the bar follows, once it has mounted. */
  target: () => HostNode | undefined;
  orientation: Orientation;
  /**
   * The viewport's top-left corner in the container, and its size, in stage pixels. A size the
   * container does not know is `undefined`: along the list, the bar then takes the viewport's length.
   */
  x: number;
  y: number;
  width?: number;
  height?: number;
}

/**
 * A scroll bar a container draws for its List: `scrollBar()` from `@tvui-kit/component/scroll-bar`
 * (or `@tvui-kit/base/scroll-bar` for a look of your own), passed as a block's `scrollBar` prop. The
 * container knows only this type, so an app that passes none carries no scroll bar code.
 */
export type ScrollBarFeature = (slot: ScrollBarSlot) => Element;
