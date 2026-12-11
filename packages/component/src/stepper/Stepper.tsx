import { Show, omit } from "solid-js";
import { Box, Stepper as BaseStepper, Text, type BoxStyleSheet, type OmitProps, type StepItem, type StepState, type StepperProps as BaseStepperProps } from "@tvui-kit/base";
import type { Color } from "@tvui-kit/core";
import { useTheme } from "../theme";

export type { StepItem, StepState, StepStatus, StepWords } from "@tvui-kit/base";

export type StepperSize = "sm" | "md" | "lg";

export interface StepperProps
  extends OmitProps<
    BaseStepperProps,
    "stepStyle" | "stepTransition" | "fontFamily" | "fontSize" | "textColor" | "descriptionColor" | "connectorColor" | "completeConnectorColor"
  > {
  /** Default `"md"`. */
  size?: StepperSize;
}

const CLEAR: Color = "#00000000";

/**
 * A styled stepper: a round indicator per step (filled with `primary` once complete or current,
 * `destructive` on error, outlined while upcoming), its label and description, and lines that fill
 * in as the steps complete.
 */
export function Stepper(props: StepperProps) {
  const theme = useTheme();
  const c = theme.colors;
  const text = () => theme.typography[props.size ?? "md"];
  const dot = () => text().lineHeight + theme.spacing.xs;
  const motion = () => ({ duration: theme.motion.duration, easing: theme.motion.easing });
  const fill = (s: StepState): Color => (s.status === "error" ? c.destructive : s.status === "upcoming" ? CLEAR : c.primary);
  const ink = (s: StepState): Color =>
    s.status === "error" ? c.destructiveForeground : s.status === "upcoming" ? c.mutedForeground : c.primaryForeground;
  const stepStyle = (s: StepState): BoxStyleSheet => ({
    padding: props.interactive ? [theme.spacing.xs, theme.spacing.sm] : 0,
    radius: theme.radius.md,
    color: CLEAR,
    scale: 1,
    alpha: 1,
    border: { width: 0, color: c.ring },
    $focus: { color: c.surface, scale: theme.focus.scale, border: { width: theme.focus.ringWidth, color: c.ring } },
    $disabled: { alpha: props.disabled ? 0.4 : 1 },
  });
  const rest = omit(props, "size");
  return (
    <BaseStepper
      {...rest}
      stepGap={props.stepGap ?? theme.spacing.sm}
      connectorLength={props.connectorLength ?? theme.spacing.xl}
      connectorColor={c.border}
      completeConnectorColor={c.primary}
      stepStyle={stepStyle}
      stepTransition={{ scale: motion() }}
      indicator={
        props.indicator ??
        ((step, s) => (
          <Box
            width={dot()}
            height={dot()}
            radius={theme.radius.full}
            direction="row"
            justify="center"
            align="center"
            color={fill(s())}
            border={{ width: s().status === "upcoming" ? 2 : 0, color: c.border }}
            transition={{ color: motion() }}
          >
            <Text fontFamily={theme.typography.fontFamily} fontSize={theme.typography.sm.fontSize} color={ink(s())}>
              {s().status === "complete" ? "✓" : s().status === "error" ? "!" : (step.icon ?? String(s().index + 1))}
            </Text>
          </Box>
        ))
      }
      content={
        props.content ??
        ((step, s) => (
          <Box direction="column" align={props.labelPlacement === "bottom" ? "center" : "start"}>
            <Text
              fontFamily={theme.typography.fontFamily}
              fontSize={text().fontSize}
              lineHeight={text().lineHeight}
              color={s().status === "upcoming" ? c.mutedForeground : s().status === "error" ? c.destructive : c.foreground}
            >
              {step.label}
            </Text>
            <Show when={step.description}>
              <Text fontFamily={theme.typography.fontFamily} fontSize={theme.typography.sm.fontSize} lineHeight={theme.typography.sm.lineHeight} color={c.mutedForeground}>
                {step.description!}
              </Text>
            </Show>
          </Box>
        ))
      }
    />
  );
}
