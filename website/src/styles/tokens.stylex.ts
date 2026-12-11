import * as stylex from "@stylexjs/stylex";

// The site's design tokens: the ui-sdk.dev palette and type. ui-sdk's own parts read the same values
// as --ui-* custom properties, which styles/site.ts sets from these on <html>, so ui-sdk components
// and StyleX styles share one set of tokens.

const DARK = "@media (prefers-color-scheme: dark)";

// Light and dark values of every colour. The defaults follow the device (data-color-scheme="system");
// lightTheme and darkTheme pin one when the reader picks it (see layouts/Base.astro).
const light = {
  background: "oklch(1 0 0)",
  foreground: "oklch(0.145 0 0)",
  muted: "oklch(0.97 0 0)",
  mutedForeground: "oklch(0.556 0 0)",
  border: "oklch(0.922 0 0)",
  input: "oklch(0.83 0 0)",
  ring: "oklch(0.708 0 0)",
  // The page behind the panels, secondary text, panel frames, the logo blue, text selection.
  canvas: "oklch(0.979 0 0)",
  subtle: "oklch(0.45 0 0)",
  frame: "oklch(0.145 0 0 / 0.15)",
  blue: "oklch(0.55 0.23 262)",
  selection: "#cce1ff",
  // The CSS color-scheme, so native parts and Shiki's light-dark() colours follow the theme.
  scheme: "light",
};
const dark: typeof light = {
  background: "oklch(0.145 0 0)",
  foreground: "oklch(0.985 0 0)",
  muted: "oklch(0.235 0 0)",
  mutedForeground: "oklch(0.708 0 0)",
  border: "oklch(1 0 0 / 0.1)",
  input: "oklch(0.32 0 0)",
  ring: "oklch(0.556 0 0)",
  canvas: "oklch(0.17 0 0)",
  subtle: "oklch(0.72 0 0)",
  frame: "oklch(0.985 0 0 / 0.15)",
  blue: "oklch(0.7 0.15 255)",
  selection: "#0b3d91",
  scheme: "dark",
};

export const colors = stylex.defineVars({
  background: { default: light.background, [DARK]: dark.background },
  foreground: { default: light.foreground, [DARK]: dark.foreground },
  muted: { default: light.muted, [DARK]: dark.muted },
  mutedForeground: { default: light.mutedForeground, [DARK]: dark.mutedForeground },
  border: { default: light.border, [DARK]: dark.border },
  input: { default: light.input, [DARK]: dark.input },
  ring: { default: light.ring, [DARK]: dark.ring },
  canvas: { default: light.canvas, [DARK]: dark.canvas },
  subtle: { default: light.subtle, [DARK]: dark.subtle },
  frame: { default: light.frame, [DARK]: dark.frame },
  blue: { default: light.blue, [DARK]: dark.blue },
  selection: { default: light.selection, [DARK]: dark.selection },
  scheme: { default: light.scheme, [DARK]: dark.scheme },
});

export const lightTheme = stylex.createTheme(colors, light);
export const darkTheme = stylex.createTheme(colors, dark);

export const fonts = stylex.defineVars({
  sans: '"Geist Variable", ui-sans-serif, system-ui, sans-serif',
  mono: '"Geist Mono Variable", ui-monospace, "SF Mono", Menlo, monospace',
});

export const breakpoints = stylex.defineConsts({
  /** Phones: one column, the sidebar above the page. */
  mobile: "@media (max-width: 767px)",
  /** Tablets: no table of contents. */
  tablet: "@media (max-width: 1024px)",
});

export const layout = stylex.defineVars({
  navHeight: "56px",
  sidebarWidth: "220px",
  tocWidth: "200px",
  maxWidth: "1280px",
  gutter: { default: "1.5rem", "@media (max-width: 767px)": "1rem" },
  sectionGap: { default: "5rem", "@media (max-width: 767px)": "3rem" },
});
