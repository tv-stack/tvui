// Live versions of the examples on docs/component/theme.
import type { Element } from "solid-js";
import { View } from "@solidtv/solid";
import { Button, List, ThemeProvider, darkTheme, lightTheme, useTheme, type ThemeTokens } from "@tvui-kit/component";

const brand: ThemeTokens = {
  ...darkTheme,
  colors: { ...darkTheme.colors, primary: "#e50914ff", ring: "#ffffffff" },
};

// The same Button under the preview's theme, lightTheme and a brand theme.
export const usage = () => (
  <List autofocus>
    <Button>Play</Button>
    <ThemeProvider theme={lightTheme}>
      <Button>Play</Button>
    </ThemeProvider>
    <ThemeProvider theme={brand}>
      <Button>Play</Button>
    </ThemeProvider>
  </List>
);

function Panel(props: { children: Element }) {
  const theme = useTheme();
  return (
    <View color={theme.colors.surface} borderRadius={theme.radius.lg} padding={theme.spacing.lg} display="flex">
      {props.children}
    </View>
  );
}

export const panel = () => (
  <Panel>
    <List autofocus>
      <Button>Play</Button>
      <Button variant="secondary">Add to list</Button>
    </List>
  </Panel>
);
