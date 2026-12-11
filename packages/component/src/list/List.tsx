import { merge } from "solid-js";
import { List as BaseList, type ListProps } from "@tvui-kit/base";
import { useTheme } from "../theme";

export type { ListProps } from "@tvui-kit/base";

/** The base List with the theme's medium spacing between items; an explicit `gap` wins. */
export function List(props: ListProps) {
  const theme = useTheme();
  return <BaseList {...merge({ gap: theme.spacing.md }, props)} />;
}
