// Small pieces the overlay previews share: a caption, a status line and a round icon button.
import { Box, Text, useTheme } from "@tvui-kit/component";
import { Button as BaseButton } from "@tvui-kit/base";

export function Caption(props: { children: string }) {
  const theme = useTheme();
  return (
    <Text fontSize={theme.typography.sm.fontSize} lineHeight={theme.typography.sm.lineHeight} color={theme.colors.mutedForeground}>
      {props.children}
    </Text>
  );
}

/** A round button with a one-character glyph, for toolbars. */
export function IconButton(props: { glyph: string; label: string; onPress?: () => void; autofocus?: boolean }) {
  const theme = useTheme();
  return (
    <BaseButton
      label={props.label}
      autofocus={props.autofocus}
      onPress={props.onPress}
      width={88}
      height={88}
      style={{
        direction: "row",
        justify: "center",
        align: "center",
        radius: theme.radius.full,
        color: theme.colors.secondary,
        scale: 1,
        border: { width: 0, color: theme.colors.ring },
        $focus: { scale: theme.focus.scale, border: { width: theme.focus.ringWidth, color: theme.colors.ring } },
      }}
      transition={{ scale: { duration: theme.motion.duration } }}
    >
      <Text fontSize={theme.typography.lg.fontSize} color={theme.colors.secondaryForeground}>
        {props.glyph}
      </Text>
    </BaseButton>
  );
}

/** A filled circle with a glyph: a status mark beside a title. */
export function StatusMark(props: { glyph: string; color?: `#${string}` }) {
  const theme = useTheme();
  return (
    <Box width={52} height={52} radius={26} color={props.color ?? theme.colors.destructive} direction="row" justify="center" align="center">
      <Text fontSize={34} color="#ffffffff">
        {props.glyph}
      </Text>
    </Box>
  );
}

