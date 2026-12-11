import { HostList, HostVirtualList, type ListProps, type VirtualListProps } from "../host";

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
