// The styled Input under a theme with a steady caret: a theme token, no module to import.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, ThemeProvider, darkTheme } from "@tvui-kit/component";

createRenderer().render(() => (
  <ThemeProvider theme={{ ...darkTheme, caret: { blink: false } }}>
    <Input label="Name" />
  </ThemeProvider>
));
