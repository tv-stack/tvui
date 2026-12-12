import type { Easing } from "./easing";

/** A color as a full hex string with alpha, e.g. `"#3b82f6ff"`. Adapters convert it to what their renderer takes. */
export type Color = `#${string}`;

export interface TextStyleToken {
  fontSize: number;
  lineHeight: number;
}

/** Semantic design tokens. Components read meanings (`primary`, `surface`), never their own fields. */
export interface ThemeTokens {
  colors: {
    background: Color;
    foreground: Color;
    surface: Color;
    surfaceForeground: Color;
    primary: Color;
    primaryForeground: Color;
    secondary: Color;
    secondaryForeground: Color;
    muted: Color;
    mutedForeground: Color;
    destructive: Color;
    destructiveForeground: Color;
    border: Color;
    /** Focus ring. */
    ring: Color;
    /**
     * Status colors, for alerts, notifications, badges, tags and icons that say something went well,
     * needs care, or is news. Optional: without them (the built-in dark and light themes leave them
     * unset) those components use a green (`#16a34a`), an amber (`#f59e0b`) and a blue (`#2563eb`)
     * that read on both, an Alert picks its accent for a light or a dark background, and a
     * notification uses `destructive` for errors.
     */
    success?: Color;
    successForeground?: Color;
    warning?: Color;
    warningForeground?: Color;
    info?: Color;
    infoForeground?: Color;
    /** The scrim drawn over the app behind a dialog or a sheet. Optional: default black at 70%. */
    overlay?: Color;
  };
  radius: { sm: number; md: number; lg: number; full: number };
  spacing: { xs: number; sm: number; md: number; lg: number; xl: number };
  typography: { fontFamily: string; sm: TextStyleToken; md: TextStyleToken; lg: TextStyleToken };
  focus: {
    /** Width of the focus ring, in pixels. */
    ringWidth: number;
    /** Scale applied to a focused control. The kit's themes use 1 (no scale); set it above 1, such as 1.08, to make focused controls grow. */
    scale: number;
  };
  motion: {
    /** Default transition duration, in milliseconds. */
    duration: number;
    /** A named curve or a cubic Bézier; every adapter maps it to its renderer's easing. */
    easing: Easing;
    /**
     * Less motion for the whole app (an accessibility setting the app reads itself): loading
     * indicators pulse in place instead of moving. Optional: the platform's own setting, where the
     * adapter reports it, applies either way.
     */
    reduced?: boolean;
  };
  /**
   * The text caret of every Input. Optional: without it a caret blinks every 500 ms. An Input's own
   * `caretBlink` prop wins over it.
   */
  caret?: {
    /** Milliseconds per blink phase, or `false` for a steady caret (some platforms' accessibility settings ask for one). */
    blink?: number | false;
  };
  /**
   * Scroll bars (`@tvui-kit/component/scroll-bar`). Optional, and so is each field: without them a
   * bar is 8 pixels thick (16 while the pointer is over it or drags it), with a `mutedForeground`
   * thumb (`foreground` while active) on a `muted` track, and a thumb never shorter than 48.
   */
  scrollBar?: {
    /** Thickness at rest, in pixels. */
    thickness?: number;
    /** Thickness while the pointer is over the bar or drags it. */
    hoverThickness?: number;
    /** The shortest the thumb gets. */
    minThumb?: number;
    track?: Color;
    thumb?: Color;
    /** The thumb while the pointer is over the bar or drags it. */
    thumbActive?: Color;
  };
}
