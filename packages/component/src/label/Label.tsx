import { omit } from "solid-js";
import { withAlpha } from "@tvui-kit/core";
import { Label as BaseLabel, type LabelProps as BaseLabelProps } from "@tvui-kit/base";
import { useTheme } from "../theme";

export type { LabelPiece } from "@tvui-kit/base";

export interface LabelProps extends BaseLabelProps {
  /** The type size: `"sm"`, `"md"` (default) or `"lg"`. */
  size?: "sm" | "md" | "lg";
  /** The text in `colors.mutedForeground`: a caption, a hint. */
  muted?: boolean;
}

/**
 * Text with the theme's look: the type scale, `colors.foreground` (or muted), the secondary text in
 * `colors.mutedForeground`, a required mark in `colors.destructive`, highlights on the ring color.
 */
export function Label(props: LabelProps) {
  const theme = useTheme();
  const type = () => theme.typography[props.size ?? "md"];
  const rest = omit(props, "size", "muted");
  return (
    <BaseLabel
      fontFamily={theme.typography.fontFamily}
      fontSize={type().fontSize}
      lineHeight={type().lineHeight}
      textColor={props.muted ? theme.colors.mutedForeground : theme.colors.foreground}
      secondaryColor={theme.colors.mutedForeground}
      requiredColor={theme.colors.destructive}
      highlightColor={theme.colors.foreground}
      highlightBackground={withAlpha(theme.colors.ring, 0.45)}
      {...rest}
    />
  );
}
