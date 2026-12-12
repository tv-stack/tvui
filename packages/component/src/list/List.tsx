import { merge } from "solid-js";
import { List as BaseList, VirtualList as BaseVirtualList, type ListProps, type VirtualListProps } from "@tvui-kit/base";
import { useTheme } from "../theme";

export type { ListProps, VirtualListProps, ListScroll, ScrollBarFeature, ScrollBarSlot } from "@tvui-kit/base";
export { useScrollBar } from "@tvui-kit/base";

/** The base List with the theme's medium spacing between items; an explicit `gap` wins. */
export function List(props: ListProps) {
  const theme = useTheme();
  return <BaseList {...merge({ gap: theme.spacing.md }, props)} />;
}

/** The base VirtualList with the theme's medium spacing between items; an explicit `gap` wins. */
export function VirtualList<T>(props: VirtualListProps<T>) {
  const theme = useTheme();
  return <BaseVirtualList {...(merge({ gap: theme.spacing.md }, props) as VirtualListProps<T>)} />;
}
