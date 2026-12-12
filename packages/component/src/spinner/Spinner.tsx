import { omit, type Element } from "solid-js";
import { Box, Text, Spinner as BaseSpinner, useMeasureText, type Color, type OmitProps, type SpinnerProps as BaseSpinnerProps } from "@tvui-kit/base";
import { useTheme } from "../theme";

export type SpinnerSize = "sm" | "md" | "lg";

export interface SpinnerProps extends OmitProps<BaseSpinnerProps, "size" | "dot" | "color" | "style"> {
  /** `sm` 32, `md` 48, `lg` 80, or a size in pixels. Default `"md"`. */
  size?: SpinnerSize | number;
  /** Dot color. Default `colors.foreground`. */
  color?: Color;
  /** What is loading: shown beside the spinner (see `labelPlacement`) and announced with `speak`. */
  label?: string;
  /** Where the label shows: after the spinner, below it, or `none` (announced only). Default `"end"`. */
  labelPlacement?: "end" | "bottom" | "none";
}

const SIZE: Record<SpinnerSize, number> = { sm: 32, md: 48, lg: 80 };

/** A styled busy indicator: dots in the foreground color that chase each other, with an optional label. */
export function Spinner(props: SpinnerProps): Element {
  const theme = useTheme();
  const rest = omit(props, "size", "color", "labelPlacement", "x", "y", "alpha", "hidden");
  const size = () => (typeof props.size === "number" ? props.size : SIZE[props.size ?? "md"]);
  const type = () => (size() >= 80 ? theme.typography.md : theme.typography.sm);
  const placement = () => (props.label ? (props.labelPlacement ?? "end") : "none");
  const measure = useMeasureText();
  // A column centers the ring over the label only inside a known width.
  const columnWidth = () =>
    Math.max(size(), Math.ceil(measure(props.label ?? "", { fontFamily: theme.typography.fontFamily, fontSize: type().fontSize })));
  return (
    <Box
      x={props.x}
      y={props.y}
      alpha={props.alpha}
      hidden={props.hidden}
      direction={placement() === "bottom" ? "column" : "row"}
      width={placement() === "bottom" ? columnWidth() : undefined}
      align="center"
      gap={theme.spacing.sm}
    >
      <BaseSpinner {...rest} size={size()} dot={{ color: props.color ?? theme.colors.foreground }} />
      {placement() !== "none" ? (
        <Text fontFamily={theme.typography.fontFamily} fontSize={type().fontSize} lineHeight={type().lineHeight} color={theme.colors.mutedForeground}>
          {props.label}
        </Text>
      ) : null}
    </Box>
  );
}
