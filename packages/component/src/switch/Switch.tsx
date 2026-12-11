import { omit } from "solid-js";
import { stateLabel } from "@tvui-kit/core";
import { Box, Button, Text, createToggle, type ButtonProps, type OmitProps, type ToggleStateProps } from "@tvui-kit/base";
import { useTheme } from "../theme";

export interface SwitchProps extends ToggleStateProps, OmitProps<ButtonProps, "children" | "onPress" | "label"> {
  /** Visible text beside the track, also announced with the state. */
  label: string;
}

/** A styled on/off switch: label, then a track whose knob slides right when on. */
export function Switch(props: SwitchProps) {
  const theme = useTheme();
  const [on, toggle] = createToggle(props);
  const rest = omit(props, "pressed", "defaultPressed", "onPressedChange", "label", "states");
  const text = theme.typography.md;
  const inset = 4;
  const trackHeight = text.lineHeight;
  const trackWidth = trackHeight * 2;
  const knob = trackHeight - 2 * inset;
  const motion = { duration: theme.motion.duration, easing: theme.motion.easing };
  return (
    <Button
      style={{
        direction: "row",
        align: "center",
        gap: theme.spacing.md,
        padding: [theme.spacing.xs, theme.spacing.sm],
        // Base values for every key a state sets: leaving a state restores them from here.
        color: "#00000000",
        border: { width: 0, color: theme.colors.ring },
        alpha: 1,
        radius: theme.radius.md,
        $focus: { color: theme.colors.surface, border: { width: theme.focus.ringWidth, color: theme.colors.ring } },
        $disabled: { alpha: 0.4 },
      }}
      {...rest}
      states={{ ...props.states, $pressed: on() }}
      label={stateLabel(props.label, on())}
      onPress={toggle}
    >
      <Text fontFamily={theme.typography.fontFamily} fontSize={text.fontSize} lineHeight={text.lineHeight} color={theme.colors.foreground}>
        {props.label}
      </Text>
      <Box
        width={trackWidth}
        height={trackHeight}
        radius={theme.radius.full}
        color={on() ? theme.colors.primary : theme.colors.muted}
        transition={{ color: motion }}
      >
        <Box
          x={on() ? trackWidth - knob - inset : inset}
          y={inset}
          width={knob}
          height={knob}
          radius={theme.radius.full}
          color={on() ? theme.colors.primaryForeground : theme.colors.mutedForeground}
          transition={{ x: motion }}
        />
      </Box>
    </Button>
  );
}
