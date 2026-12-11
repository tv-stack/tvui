// NewOmit, not Omit: ElementNode has a string index signature that Omit collapses every prop into.
import type { NewOmit } from "@solidtv/solid";
import { omit } from "solid-js";
import { Text, View } from "@solidtv/solid";
import { Button, createToggle, type ButtonProps, type ToggleStateProps } from "@tvui-kit/base";
import { useTheme } from "../theme";

export interface CheckboxProps extends ToggleStateProps, NewOmit<ButtonProps, "children" | "onPress" | "label"> {
  /** Visible text beside the box, also announced with the state. */
  label: string;
}

/** A styled checkbox: an outlined box that fills, with an inner mark, when checked. */
export function Checkbox(props: CheckboxProps) {
  const theme = useTheme();
  const [checked, toggle] = createToggle(props);
  const rest = omit(props, "pressed", "defaultPressed", "onPressedChange", "label");
  const text = theme.typography.md;
  const box = text.lineHeight;
  const mark = box / 2;
  return (
    <Button
      style={{
        display: "flex",
        alignItems: "center",
        gap: theme.spacing.sm,
        padding: [theme.spacing.xs, theme.spacing.sm],
        // Base values for every key a state sets: leaving a state restores them from here.
        color: "#00000000",
        border: { width: 0, color: theme.colors.ring },
        alpha: 1,
        borderRadius: theme.radius.md,
        $focus: { color: theme.colors.surface, border: { width: theme.focus.ringWidth, color: theme.colors.ring } },
        $disabled: { alpha: 0.4 },
      }}
      {...rest}
      states={{ $pressed: checked(), $disabled: !!props.disabled }}
      label={`${props.label}, ${checked() ? "checked" : "not checked"}`}
      onPress={toggle}
    >
      <View
        width={box}
        height={box}
        borderRadius={theme.radius.sm}
        color={checked() ? theme.colors.primary : "#00000000"}
        border={{ width: 3, color: checked() ? theme.colors.primary : theme.colors.border }}
      >
        <View
          x={(box - mark) / 2}
          y={(box - mark) / 2}
          width={mark}
          height={mark}
          borderRadius={theme.radius.sm / 2}
          color={theme.colors.primaryForeground}
          alpha={checked() ? 1 : 0}
        />
      </View>
      <Text fontFamily={theme.typography.fontFamily} fontSize={text.fontSize} lineHeight={text.lineHeight} color={theme.colors.foreground}>
        {props.label}
      </Text>
    </Button>
  );
}
