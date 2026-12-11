import { omit, type Element } from "solid-js";
import { progressFraction, progressPercent } from "@tvui-kit/core";
import {
  Box,
  Text,
  Progress as BaseProgress,
  ProgressCircle as BaseProgressCircle,
  type Color,
  type OmitProps,
  type ProgressCircleProps as BaseProgressCircleProps,
  type ProgressProps as BaseProgressProps,
} from "@tvui-kit/base";
import { useTheme } from "../theme";

export type ProgressSize = "sm" | "md" | "lg";

type Look = "track" | "indicator" | "bufferIndicator" | "height" | "color" | "style";

export interface ProgressProps extends OmitProps<BaseProgressProps, Look> {
  /** Text above the bar, also announced. */
  label?: string;
  /** The percentage (or `valueText`) at the end of the row above the bar. */
  showValue?: boolean;
  /** Bar thickness. Default `"md"`. */
  size?: ProgressSize;
  /** Indicator color. Default `colors.primary`. */
  color?: Color;
  /** Width of the bar. Default 640. */
  width?: number;
}

const BAR: Record<ProgressSize, number> = { sm: 6, md: 10, lg: 16 };

/** The text a progress shows as its value: `valueText`, else the percentage. */
const valueOf = (props: Pick<ProgressProps, "value" | "min" | "max" | "valueText">) => {
  const fraction = progressFraction(props.value, { min: props.min, max: props.max });
  const value = Math.max(props.min ?? 0, Math.min(props.max ?? 100, props.value ?? 0));
  return props.valueText?.(value, fraction) ?? `${progressPercent(fraction)}%`;
};

/**
 * A styled progress bar: a rounded track in `colors.secondary` and an indicator in `colors.primary`, with
 * a label and the value above it. Buffer, steps and the looping indeterminate indicator come from the
 * base `Progress`.
 */
export function Progress(props: ProgressProps): Element {
  const theme = useTheme();
  const rest = omit(props, "label", "showValue", "size", "color", "width", "x", "y", "alpha", "hidden", "grow");
  const height = () => BAR[props.size ?? "md"];
  const width = () => props.width ?? 640;
  const radius = () => theme.radius.full;
  const type = theme.typography.sm;
  const text = (content: () => string, color: Color) => (
    <Text fontFamily={theme.typography.fontFamily} fontSize={type.fontSize} lineHeight={type.lineHeight} color={color}>
      {content()}
    </Text>
  );
  const header = () => !!props.label || (!!props.showValue && !props.indeterminate);
  return (
    <Box x={props.x} y={props.y} alpha={props.alpha} hidden={props.hidden} grow={props.grow} direction="column" gap={theme.spacing.xs} width={width()}>
      {header() ? (
        <Box direction="row" justify="space-between" width={width()} height={type.lineHeight}>
          {text(() => props.label ?? "", theme.colors.foreground)}
          {props.showValue && !props.indeterminate ? text(() => valueOf(props), theme.colors.mutedForeground) : null}
        </Box>
      ) : null}
      <BaseProgress
        {...rest}
        label={props.label}
        width={width()}
        height={height()}
        track={{ color: theme.colors.secondary, radius: radius() }}
        indicator={{ color: props.color ?? theme.colors.primary, radius: radius() }}
        bufferIndicator={{ color: theme.colors.mutedForeground, radius: radius(), alpha: 0.5 }}
        motion={{ duration: theme.motion.duration, easing: theme.motion.easing }}
      />
    </Box>
  );
}

export interface ProgressCircleProps extends OmitProps<BaseProgressCircleProps, "track" | "indicator" | "size" | "color" | "style"> {
  /** `sm` 48, `md` 80, `lg` 120, or a size in pixels. Default `"md"`. */
  size?: ProgressSize | number;
  /** The percentage (or `valueText`) in the middle. Ignored with children. */
  showValue?: boolean;
  /** Color of the dots reached. Default `colors.primary`. */
  color?: Color;
}

const CIRCLE: Record<ProgressSize, number> = { sm: 48, md: 80, lg: 120 };

/** A styled progress ring: dots in `colors.secondary` that fill with `colors.primary`, the value in the middle. */
export function ProgressCircle(props: ProgressCircleProps): Element {
  const theme = useTheme();
  const rest = omit(props, "size", "showValue", "color", "children");
  const size = () => (typeof props.size === "number" ? props.size : CIRCLE[props.size ?? "md"]);
  const type = () => (size() >= 100 ? theme.typography.md : theme.typography.sm);
  return (
    <BaseProgressCircle
      {...rest}
      size={size()}
      track={{ color: theme.colors.secondary }}
      indicator={{ color: props.color ?? theme.colors.primary }}
    >
      {props.children ??
        (props.showValue && !props.indeterminate ? (
          <Text fontFamily={theme.typography.fontFamily} fontSize={type().fontSize} lineHeight={type().lineHeight} color={theme.colors.foreground}>
            {valueOf(props)}
          </Text>
        ) : undefined)}
    </BaseProgressCircle>
  );
}
