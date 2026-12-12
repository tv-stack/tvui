import { omit } from "solid-js";
import { Button as BaseButton, Text, type ButtonProps as BaseButtonProps, type OmitProps } from "@tvui-kit/base";
import { useTheme } from "../theme";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends OmitProps<BaseButtonProps, "children"> {
  /** Text shown on the button. Also announced, unless `label` is set. */
  children: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/** A styled button: theme colors per variant, size from the type scale, the ring on focus (and the theme's `focus.scale`, 1 by default). */
export function Button(props: ButtonProps) {
  const theme = useTheme();
  const rest = omit(props, "children", "variant", "size", "label");
  const colors = () => {
    const c = theme.colors;
    switch (props.variant ?? "primary") {
      case "secondary":
        return [c.secondary, c.secondaryForeground] as const;
      case "ghost":
        return ["#00000000", c.foreground] as const;
      case "danger":
        return [c.destructive, c.destructiveForeground] as const;
      default:
        return [c.primary, c.primaryForeground] as const;
    }
  };
  const size = () => props.size ?? "md";
  const text = () => theme.typography[size()];
  const paddingX = () => theme.spacing[size() === "sm" ? "sm" : size() === "md" ? "md" : "lg"];
  return (
    <BaseButton
      style={{
        direction: "row",
        // Without a width the button fits its text (the padding centers it); with one, the text is centered.
        justify: props.width === undefined ? "start" : "center",
        align: "center",
        height: text().lineHeight + 2 * theme.spacing.xs,
        padding: [0, paddingX()],
        color: colors()[0],
        // Base values for every key a state sets: leaving a state restores them from here.
        scale: 1,
        border: { width: 0, color: theme.colors.ring },
        alpha: 1,
        radius: theme.radius.md,
        $focus: { scale: theme.focus.scale, border: { width: theme.focus.ringWidth, color: theme.colors.ring } },
        $disabled: { alpha: 0.4 },
      }}
      transition={{ scale: { duration: theme.motion.duration, easing: theme.motion.easing } }}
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
