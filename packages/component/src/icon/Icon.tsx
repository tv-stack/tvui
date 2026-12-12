import { omit } from "solid-js";
import { Icon as BaseIcon, type IconProps as BaseIconProps, type OmitProps } from "@tvui-kit/base";
import { toneColors, useTheme, type Tone } from "../theme";

export type { IconData } from "@tvui-kit/base";

/** `sm` 24, `md` 32, `lg` 48 pixels: sizes that read from across a room. */
export type IconSize = "sm" | "md" | "lg";

const SIZES: Record<IconSize, number> = { sm: 24, md: 32, lg: 48 };

/** An icon size in pixels. */
export const iconSize = (size: IconSize | number | undefined): number => (typeof size === "number" ? size : SIZES[size ?? "md"]);

export interface IconProps extends OmitProps<BaseIconProps, "size"> {
  /** `"sm"`, `"md"` (default), `"lg"`, or pixels. */
  size?: IconSize | number;
  /** Colors it with a tone's color. Default: the theme's foreground. `color` wins. */
  tone?: Tone | "muted";
}

/** A vector icon in the theme's foreground color (or a tone's), at a TV size. */
export function Icon(props: IconProps) {
  const theme = useTheme();
  const color = () => {
    if (props.color) return props.color;
    if (!props.tone) return props.svg || props.src ? undefined : theme.colors.foreground;
    if (props.tone === "muted") return theme.colors.mutedForeground;
    if (props.tone === "secondary") return theme.colors.secondaryForeground;
    if (props.tone === "primary") return theme.colors.primary;
    return toneColors(theme, props.tone).fill;
  };
  const rest = omit(props, "size", "tone", "color");
  return <BaseIcon {...rest} size={iconSize(props.size)} color={color()} />;
}
