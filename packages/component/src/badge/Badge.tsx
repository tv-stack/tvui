import { omit } from "solid-js";
import { Badge as BaseBadge, type BadgeProps as BaseBadgeProps, type OmitProps } from "@tvui-kit/base";
import { toneColors, useTheme, type Tone } from "../theme";

export type { BadgePlacement } from "@tvui-kit/base";

/** `sm` 24, `md` 32 (default), `lg` 40 pixels high. */
export type BadgeSize = "sm" | "md" | "lg";

const SIZES: Record<BadgeSize, number> = { sm: 24, md: 32, lg: 40 };

export interface BadgeProps extends OmitProps<BaseBadgeProps, "size"> {
  /** `"sm"`, `"md"` (default) or `"lg"`. */
  size?: BadgeSize;
  /** Default `"danger"`: the color of a notification. */
  tone?: Tone;
}

/**
 * A count, dot or icon on a corner of its content, with the theme's look: the tone's fill (red by
 * default), a ring in the background color that cuts it out of what it sits on, and the theme's motion
 * when it appears, grows or goes.
 */
export function Badge(props: BadgeProps) {
  const theme = useTheme();
  const height = () => SIZES[props.size ?? "md"];
  const colors = () => toneColors(theme, props.tone ?? "danger");
  const ring = () => (props.size === "sm" ? 2 : 3);
  const rest = omit(props, "size", "tone", "color", "border", "textColor");
  return (
    <BaseBadge
      fontFamily={theme.typography.fontFamily}
      dotSize={Math.round(height() / 2)}
      motion={{ duration: theme.motion.duration, easing: theme.motion.easing }}
      {...rest}
      size={height()}
      color={props.color ?? colors().fill}
      textColor={props.textColor ?? colors().foreground}
      border={props.border ?? { width: ring(), color: theme.colors.background }}
    />
  );
}
