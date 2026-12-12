import { omit } from "solid-js";
import { Sidebar as BaseSidebar, type BoxStyleSheet, type OmitProps, type SidebarItemState, type SidebarProps as BaseSidebarProps } from "@tvui-kit/base";
import type { Color } from "@tvui-kit/core";
import { useTheme } from "../theme";

export type { SidebarGroup, SidebarItem, SidebarItemState, SidebarSlotContext, TreeWords } from "@tvui-kit/base";

export interface SidebarProps
  extends OmitProps<
    BaseSidebarProps,
    "itemStyle" | "itemTransition" | "fontFamily" | "fontSize" | "textColor" | "activeTextColor" | "mutedTextColor" | "duration"
  > {}

const CLEAR: Color = "#00000000";

/**
 * A styled side navigation on a `surface` panel: the current page marked with a `primary` bar and
 * bold text color, the focused item on a `secondary` fill with the theme's ring. With
 * `collapsed="auto"` it shows icons only until focus comes in.
 */
export function Sidebar(props: SidebarProps) {
  const theme = useTheme();
  const c = theme.colors;
  const motion = () => ({ duration: theme.motion.duration, easing: theme.motion.easing });
  const itemStyle = (s: SidebarItemState): BoxStyleSheet => ({
    width: (s.collapsed ? (props.collapsedWidth ?? 96) : (props.width ?? 360)) - 2 * theme.spacing.xs,
    color: s.active ? c.secondary : CLEAR,
    radius: theme.radius.md,
    alpha: 1,
    border: { width: 0, color: c.ring },
    $focus: { color: s.active ? c.secondary : c.muted, border: { width: theme.focus.ringWidth, color: c.ring } },
    $disabled: { alpha: 0.4 },
  });
  const rest = omit(props, "children" as never);
  return (
    <BaseSidebar
      color={c.surface}
      padding={theme.spacing.xs}
      {...rest}
      itemStyle={itemStyle}
      itemTransition={{ color: motion(), width: motion() }}
      fontFamily={theme.typography.fontFamily}
      fontSize={theme.typography.md.fontSize}
      itemHeight={theme.typography.md.lineHeight + theme.spacing.md}
      iconWidth={(props.collapsedWidth ?? 96) - 2 * theme.spacing.xs}
      textColor={c.mutedForeground}
      activeTextColor={c.foreground}
      mutedTextColor={c.mutedForeground}
      duration={theme.motion.duration}
    />
  );
}
