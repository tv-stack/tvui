import { createContext, useContext, type Element } from "solid-js";
import type { ThemeTokens } from "@tvui-kit/core";

export type { Color, TextStyleToken, ThemeTokens, Easing, EasingName } from "@tvui-kit/core";

const ThemeContext = createContext<ThemeTokens | null>(null);

export interface ThemeProviderProps {
  theme: ThemeTokens;
  children?: Element;
}

/** Provides `theme` to every component below it. */
export function ThemeProvider(props: ThemeProviderProps) {
  return <ThemeContext value={props.theme}>{props.children}</ThemeContext>;
}

/** The nearest provided theme, or `null` when there is none. */
export function useProvidedTheme(): ThemeTokens | null {
  return useContext(ThemeContext);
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
