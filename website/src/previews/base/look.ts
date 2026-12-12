// The docs' base examples are unstyled; previews add this one look so items and focus are visible.
// Its colors come from the theme of the frame the preview is shown in (dark or light), so every base
// preview reads in both. Every key a state sets has a base value, so leaving the state restores it.
import type { BoxStyleSheet, Color } from "@tvui-kit/base";
import { useTheme } from "@tvui-kit/component";

/** The frame theme's colors, under the names the base previews use. */
export interface Palette {
  /** Text, and a fill that text in `stage` sits on (a tooltip bubble, a chosen chip). */
  text: Color;
  /** Secondary text: hints, captions, placeholders. */
  subtle: Color;
  /** An item's fill: buttons, tracks, cards. */
  fill: Color;
  /** Lines, frames, empty tracks, placeholder art. */
  line: Color;
  /** A panel above the stage: a dialog, a sheet, a menu. */
  panel: Color;
  /** The stage itself: rings that cut into it, text on a `text` fill. */
  stage: Color;
  /** The focus and selection color. */
  accent: Color;
  /** Text on `accent` and on the status colors. */
  onAccent: Color;
}

/** The {@link Palette} of the frame's theme (dark when there is none, as in the tests). */
export function usePalette(): Palette {
  const c = useTheme().colors;
  return {
    text: c.foreground,
    subtle: c.mutedForeground,
    fill: c.muted,
    line: c.border,
    panel: c.surface,
    stage: c.background,
    accent: c.ring,
    onAccent: "#ffffffff",
  };
}

/** The one look the base previews give a button: a `fill`, ringed in `accent` when focused. */
export function useLook(palette: Palette = usePalette()) {
  return {
    color: palette.fill,
    border: { width: 0, color: palette.accent },
    alpha: 1,
    radius: 12,
    direction: "row",
    justify: "center",
    align: "center",
    $focus: { border: { width: 4, color: palette.accent } },
    $disabled: { alpha: 0.4 },
  } satisfies BoxStyleSheet;
}

/** A Select's menu and text in the palette: the menu on `fill`, the focused option on `accent`. */
export const selectLook = (p: Palette) =>
  ({
    textColor: p.text,
    mutedColor: p.subtle,
    menuColor: p.fill,
    focusColor: p.accent,
    focusTextColor: p.onAccent,
    checkColor: p.text,
  }) as const;

/** A Menu in the palette: on `fill`, the focused item on `accent`, separators in `line`. */
export const menuLook = (p: Palette) =>
  ({
    color: p.fill,
    textColor: p.text,
    mutedTextColor: p.subtle,
    focusColor: p.accent,
    focusTextColor: p.onAccent,
    separatorColor: p.line,
  }) as const;

/** A Slider in the palette: a `line` track, the `accent` range, a `text` thumb that turns `accent` with focus. */
export const sliderLook = (p: Palette) =>
  ({
    trackColor: p.line,
    rangeColor: p.accent,
    thumbColor: p.text,
    thumbFocusColor: p.accent,
    markColor: p.subtle,
  }) as const;
