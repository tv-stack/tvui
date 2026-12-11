import * as stylex from "@stylexjs/stylex";
import { colors, darkTheme, fonts, lightTheme } from "./tokens.stylex";

// What the helpers take: styles from stylex.create, a theme from createTheme or a marker, and
// falsy entries for styles that do not apply. (stylex.props's own parameter type has no room for themes.)
type Style = object | false | null | undefined;
const props = stylex.props as (...styles: Style[]) => ReturnType<typeof stylex.props>;
const attrs = stylex.attrs as (...styles: Style[]) => ReturnType<typeof stylex.attrs>;

/** class and style attributes for an element, from StyleX styles. */
export const sx = (...styles: Style[]) => attrs(...styles);
/** Only the class names, for components that take a `class` prop. */
export const cx = (...styles: Style[]) => props(...styles).className ?? "";

/** The theme classes that pin light or dark on <html>, by data-color-scheme value. */
export const themeClasses = { light: cx(lightTheme), dark: cx(darkTheme) };

export const page = stylex.create({
  // ui-sdk's parts (@ui-sdk/core/web.css) read --ui-* custom properties: they get the site's tokens.
  html: {
    "--ui-background": colors.background,
    "--ui-foreground": colors.foreground,
    "--ui-muted": colors.muted,
    "--ui-muted-foreground": colors.mutedForeground,
    "--ui-border": colors.border,
    "--ui-input": colors.input,
    "--ui-ring": colors.ring,
    "--ui-primary": colors.foreground,
    "--ui-primary-foreground": colors.background,
    "--ui-radius": "0",
    "--ui-font-size": "0.875rem",
    "--ui-font-sans": fonts.sans,
    "--ui-font-mono": fonts.mono,
    // For styles/reset.css, which StyleX does not generate (text selection).
    "--site-selection": colors.selection,
    colorScheme: colors.scheme,
    backgroundColor: colors.canvas,
    color: colors.foreground,
  },
  body: {
    margin: 0,
    fontFamily: fonts.sans,
    fontSize: 15,
    lineHeight: 1.65,
    WebkitFontSmoothing: "antialiased",
  },
});

/** Small uppercase mono label above a section. */
export const text = stylex.create({
  kicker: {
    fontFamily: fonts.mono,
    fontSize: 11,
    fontWeight: 400,
    lineHeight: 1.5,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: colors.mutedForeground,
  },
  badge: {
    display: "inline-block",
    fontFamily: fonts.mono,
    fontSize: 10,
    fontWeight: 400,
    lineHeight: 1,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: colors.mutedForeground,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    padding: "0.35em 0.5em",
    verticalAlign: "middle",
  },
});
