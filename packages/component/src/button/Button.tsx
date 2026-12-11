// NewOmit, not Omit: ElementNode has a string index signature that Omit collapses every prop into.
import type { NewOmit } from "@solidtv/solid";
import { omit } from "solid-js";
import { Text } from "@solidtv/solid";
import { Button as BaseButton, type ButtonProps as BaseButtonProps } from "@tvui-kit/base";
import { useTheme } from "../theme";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends NewOmit<BaseButtonProps, "children"> {
  /** Text shown on the button. Also announced, unless `label` is set. */
  children: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/** A styled button: theme colors per variant, size from the type scale, scale-up and ring on focus. */
export function Button(props: ButtonProps) {
  const theme = useTheme();
  const rest = omit(props, "children", "variant", "size", "label");
  const colors = () => {
    const c = theme.colors;
    switch (props.variant ?? "primary") {
      case "secondary":
        return [c.secondary, c.secondaryForeground];
      case "ghost":
        return ["#00000000", c.foreground];
      case "danger":
        return [c.destructive, c.destructiveForeground];
      default:
        return [c.primary, c.primaryForeground];
    }
  };
  const size = () => props.size ?? "md";
  const text = () => theme.typography[size()];
  const paddingX = () => theme.spacing[size() === "sm" ? "sm" : size() === "md" ? "md" : "lg"];
  return (
    <BaseButton
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: text().lineHeight + 2 * theme.spacing.xs,
        padding: [0, paddingX()],
        color: colors()[0],
        borderRadius: theme.radius.md,
        transition: { scale: { duration: theme.motion.duration, easing: theme.motion.easing } },
        $focus: { scale: theme.focus.scale, border: { width: theme.focus.ringWidth, color: theme.colors.ring } },
        $disabled: { alpha: 0.4 },
      }}
      label={props.label ?? props.children}
      {...rest}
    >
      <Text
        fontFamily={theme.typography.fontFamily}
        fontSize={text().fontSize}
        lineHeight={text().lineHeight}
        color={colors()[1]}
      >
        {props.children}
      </Text>
    </BaseButton>
  );
}
