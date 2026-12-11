import { merge, omit } from "solid-js";
import { Box, Tabs as BaseTabs, Text, useMeasureText, type BoxStyleSheet, type TabItem, type TabState, type TabsProps as BaseTabsProps, type OmitProps } from "@tvui-kit/base";
import type { Color } from "@tvui-kit/core";
import { useTheme } from "../theme";

export type { TabItem, TabState, TabsActivation, TabWords } from "@tvui-kit/base";

export type TabsVariant = "underline" | "pill" | "segmented" | "outline";
export type TabsSize = "sm" | "md" | "lg";

export interface TabsProps
  extends OmitProps<BaseTabsProps, "tabStyle" | "fontFamily" | "fontSize" | "textColor" | "selectedTextColor"> {
  /** Default `"underline"`. */
  variant?: TabsVariant;
  /** Default `"md"`. */
  size?: TabsSize;
  /** A tab's widest; a longer label is cut short with an ellipsis. */
  maxTabWidth?: number;
}

const CLEAR: Color = "#00000000";

/**
 * A styled tab bar: `underline` (a line under the selected tab, for a page's top navigation),
 * `pill`, `segmented` (a track the selected tab sits raised in) or `outline`. The focused tab gets
 * the theme's ring and focus scale; a badge is drawn as a small pill after the label.
 */
export function Tabs(props: TabsProps) {
  const theme = useTheme();
  const measure = useMeasureText();
  const c = theme.colors;
  const variant = () => props.variant ?? "underline";
  const text = () => theme.typography[props.size ?? "md"];
  const padX = () => theme.spacing[props.size === "sm" ? "sm" : props.size === "lg" ? "lg" : "md"];
  const height = () => text().lineHeight + 2 * theme.spacing.xs + (variant() === "underline" ? theme.spacing.xs : 0);
  const motion = () => ({ duration: theme.motion.duration, easing: theme.motion.easing });
  const fill = (s: TabState): Color => {
    if (variant() === "pill" && s.selected) return c.primary;
    if (variant() === "segmented" && s.selected) return c.background;
    return s.focused ? c.surface : CLEAR;
  };
  const ink = (s: TabState): Color => {
    if (variant() === "pill" && s.selected) return c.primaryForeground;
    return s.selected || s.focused ? c.foreground : c.mutedForeground;
  };
  const tabStyle = (s: TabState): BoxStyleSheet => ({
    direction: "column",
    justify: "center",
    align: "center",
    height: height(),
    padding: [0, padX()],
    color: fill(s),
    radius: variant() === "pill" ? theme.radius.full : theme.radius.md,
    scale: 1,
    alpha: 1,
    border: { width: variant() === "outline" && s.selected ? 2 : 0, color: variant() === "outline" ? c.border : c.ring },
    $focus: { scale: theme.focus.scale, border: { width: theme.focus.ringWidth, color: c.ring } },
    $disabled: { alpha: 0.4 },
  });
  const label = (item: TabItem, s: () => TabState) => {
    const max = () => (props.maxTabWidth === undefined ? undefined : props.maxTabWidth - 2 * padX() - badgeWidth(item));
    const width = () => Math.min(measure(item.label, { fontFamily: theme.typography.fontFamily, fontSize: text().fontSize }), max() ?? Infinity);
    return (
      <>
        <Box direction="row" align="center" gap={theme.spacing.xs}>
          <Text
            fontFamily={theme.typography.fontFamily}
            fontSize={text().fontSize}
            lineHeight={text().lineHeight}
            color={ink(s())}
            width={max()}
            maxLines={max() === undefined ? undefined : 1}
          >
            {item.label}
          </Text>
          {item.badge !== undefined && (
            <Box direction="row" align="center" height={theme.typography.sm.lineHeight} padding={[0, theme.spacing.xs]} radius={theme.radius.full} color={s().selected && variant() === "pill" ? c.primaryForeground : c.secondary}>
              <Text fontFamily={theme.typography.fontFamily} fontSize={theme.typography.sm.fontSize} color={s().selected && variant() === "pill" ? c.primary : c.secondaryForeground}>
                {String(item.badge)}
              </Text>
            </Box>
          )}
        </Box>
        {variant() === "underline" && (
          <Box
            width={width() + (item.badge !== undefined ? badgeWidth(item) : 0)}
            height={4}
            radius={2}
            color={s().selected ? c.primary : CLEAR}
            transition={{ color: motion() }}
          />
        )}
      </>
    );
  };
  const badgeWidth = (item: TabItem) =>
    item.badge === undefined
      ? 0
      : theme.spacing.xs + 2 * theme.spacing.xs + measure(String(item.badge), { fontFamily: theme.typography.fontFamily, fontSize: theme.typography.sm.fontSize });
  const rest = omit(props, "variant", "size", "maxTabWidth", "tab");
  const bar = () =>
    variant() === "segmented"
      ? { color: c.secondary, radius: theme.radius.lg, padding: theme.spacing.xs, gap: theme.spacing.xs }
      : { gap: variant() === "underline" ? theme.spacing.xs : theme.spacing.sm };
  return (
    <BaseTabs
      {...merge(bar(), rest)}
      tabStyle={tabStyle}
      tab={props.tab ?? label}
      tabTransition={{ scale: motion(), color: motion() }}
    />
  );
}
