// What every adapter's stage shares: the factory's contract, and the frame a preview sits in.
import { omit, type Component } from "solid-js";
import { Box, ThemeProvider, type BoxProps, type ThemeTokens } from "@tvui-kit/component";

/** What a stage factory gets: the preview to show and the theme to show it in. */
export interface StageOptions {
  Preview: Component;
  theme: ThemeTokens;
  /** The id of the element the renderer draws into. */
  target: string;
}

/** Creates the adapter's renderer in `target` and mounts the preview in a {@link Frame}. */
export type StageFactory = (options: StageOptions) => Promise<void>;

/**
 * The stage itself, in kit components: the theme's background, content at the left inside TV-safe
 * padding (a vertical list fills its parent, so it cannot be centered). A factory may add props of
 * its adapter's own.
 */
export function Frame(props: BoxProps & { tokens: ThemeTokens; Preview: Component }) {
  const { tokens: theme, Preview } = props;
  const rest = omit(props, "tokens", "Preview");
  return (
    <ThemeProvider theme={theme}>
      <Box width={1920} height={1080} color={theme.colors.background} direction="row" align="center" padding={[120, 160]} {...rest}>
        <Preview />
      </Box>
    </ThemeProvider>
  );
}
