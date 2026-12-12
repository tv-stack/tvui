import { omit, type Element } from "solid-js";
import type { ThemeTokens } from "@tvui-kit/core";
import { Box, Keyboard as BaseKeyboard, type KeyboardLook, type KeyboardProps as BaseKeyboardProps, type OmitProps } from "@tvui-kit/base";
import { useTheme } from "../theme";

export {
  actionKey,
  bottomRow,
  chars,
  createKeyboardTarget,
  defaultKeyboardLayouts,
  layoutKey,
  qwertyLayout,
  symbolsLayout,
  symbolsMoreLayout,
  type KeyboardAction,
  type KeyboardField,
  type KeyboardKey,
  type KeyboardKeyState,
  type KeyboardLayout,
  type KeyboardLook,
  type KeyboardTarget,
  type KeyPosition,
} from "@tvui-kit/base";

/** `sm`, `md` (the default) or `lg`: the key size and type size from the theme's scale. */
export type KeyboardSize = "sm" | "md" | "lg";

export interface KeyboardProps extends BaseKeyboardProps {
  /** Key size and type size from the theme's scale. Default `"md"`. */
  size?: KeyboardSize;
  /** Draws the keys on a `colors.surface` panel. Default `true`. */
  panel?: boolean;
}

/**
 * The keys' look in `theme` at `size`: square keys as tall as a line of `typography[size]` plus
 * `spacing.sm` above and below, `muted` character keys, `secondary` action keys, `primary` for Done
 * and Shift or Caps lock while on, and the focus ring and scale.
 */
export function keyboardLook(theme: ThemeTokens, size: KeyboardSize = "md"): KeyboardLook {
  const c = theme.colors;
  const type = theme.typography[size];
  const height = type.lineHeight + 2 * theme.spacing.sm;
  return {
    keyWidth: height,
    keyHeight: height,
    gap: theme.spacing.xs,
    radius: theme.radius.sm,
    fontFamily: theme.typography.fontFamily,
    fontSize: type.fontSize,
    actionFontSize: theme.typography[size === "lg" ? "md" : "sm"].fontSize,
    textColor: c.foreground,
    keyColor: c.muted,
    actionKeyColor: c.secondary,
    activeKeyColor: c.primary,
    activeTextColor: c.primaryForeground,
    focus: { scale: theme.focus.scale, border: { width: theme.focus.ringWidth, color: c.ring } },
    transition: {
      scale: { duration: theme.motion.duration, easing: theme.motion.easing },
      color: { duration: theme.motion.duration, easing: theme.motion.easing },
    },
  };
}

/**
 * An on-screen keyboard with the theme's look, built on the base
 * Keyboard: keys sized from the type scale on a `surface` panel, the focus ring and scale on the
 * focused key. The arrows move by where keys are on screen, a layout switch keeps focus in place,
 * and OK types into the bound Input or the keyboard's own value.
 */
export function Keyboard(props: KeyboardProps): Element {
  const theme = useTheme();
  const rest = omit(props, "size", "panel", "look", "x", "y");
  const panel = () => props.panel !== false;
  return (
    <Box
      x={props.x}
      y={props.y}
      padding={panel() ? theme.spacing.sm : 0}
      radius={theme.radius.md}
      color={panel() ? theme.colors.surface : "#00000000"}
      direction="row"
    >
      <BaseKeyboard {...rest} look={{ ...keyboardLook(theme, props.size), ...props.look }} />
    </Box>
  );
}
