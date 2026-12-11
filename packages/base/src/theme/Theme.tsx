import { createContext, useContext, type Element } from "solid-js";

/** A color as a full hex string with alpha, e.g. `"#3b82f6ff"`. */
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
  };
  radius: { sm: number; md: number; lg: number; full: number };
  spacing: { xs: number; sm: number; md: number; lg: number; xl: number };
  typography: { fontFamily: string; sm: TextStyleToken; md: TextStyleToken; lg: TextStyleToken };
  focus: {
    /** Width of the focus ring, in pixels. */
    ringWidth: number;
    /** Scale applied to a focused control. */
    scale: number;
  };
  motion: {
    /** Default transition duration, in milliseconds. */
    duration: number;
    easing: string;
  };
}

const ThemeContext = createContext<ThemeTokens | null>(null);

export interface ThemeProviderProps {
  theme: ThemeTokens;
  children?: Element;
}

/** Provides `theme` to every component below it. */
export function ThemeProvider(props: ThemeProviderProps) {
  return <ThemeContext value={props.theme}>{props.children}</ThemeContext>;
}

/**
 * Returns the nearest provided theme, else `fallback`.
 * Throws when neither exists: base components ship no default look.
 */
export function useTheme(fallback?: ThemeTokens): ThemeTokens {
  const theme = useContext(ThemeContext) ?? fallback;
  if (!theme) throw new Error("useTheme: no ThemeProvider above this component and no fallback theme given");
  return theme;
}
