import type { Color, ThemeTokens } from "@tvui-kit/base";

/** What a badge, a tag or an icon says with its color. */
export type Tone = "primary" | "secondary" | "danger" | "success" | "warning" | "info";

// When a theme has no status colors of its own.
const FALLBACK = {
  success: ["#16a34aff", "#fafafaff"],
  warning: ["#f59e0bff", "#171717ff"],
  info: ["#2563ebff", "#fafafaff"],
} as const;

/** A tone's fill and the color of text and icons on it, from the theme. */
export function toneColors(theme: ThemeTokens, tone: Tone): { fill: Color; foreground: Color } {
  const c = theme.colors;
  switch (tone) {
    case "primary":
      return { fill: c.primary, foreground: c.primaryForeground };
    case "secondary":
      return { fill: c.secondary, foreground: c.secondaryForeground };
    case "danger":
      return { fill: c.destructive, foreground: c.destructiveForeground };
    default:
      return { fill: c[tone] ?? FALLBACK[tone][0], foreground: c[`${tone}Foreground`] ?? FALLBACK[tone][1] };
  }
}
