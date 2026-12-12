import { omit, type Element } from "solid-js";
import { Shimmer as BaseShimmer, type Color, type OmitProps, type ShimmerProps as BaseShimmerProps } from "@tvui-kit/base";
import { useTheme } from "../theme";

export type ShimmerSize = "sm" | "md" | "lg";

export interface ShimmerProps extends OmitProps<BaseShimmerProps, "fontFamily" | "fontSize" | "lineHeight" | "color" | "highlightColor"> {
  /** Type size from the theme. Default `"md"`. */
  size?: ShimmerSize;
  /** Text color. Default `colors.mutedForeground`. */
  color?: Color;
  /** Band color. Default `colors.foreground`. */
  highlightColor?: Color;
}

/** Styled loading text: the theme's type in the muted color, swept by a band in the foreground color. */
export function Shimmer(props: ShimmerProps): Element {
  const theme = useTheme();
  const rest = omit(props, "size", "color", "highlightColor");
  const type = () => theme.typography[props.size ?? "md"];
  return (
    <BaseShimmer
      {...rest}
      fontFamily={theme.typography.fontFamily}
      fontSize={type().fontSize}
      lineHeight={type().lineHeight}
      color={props.color ?? theme.colors.mutedForeground}
      highlightColor={props.highlightColor ?? theme.colors.foreground}
    />
  );
}
