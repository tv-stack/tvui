// The styled Input under a theme with a steady caret: a theme token, no module to import.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, ThemeProvider, darkTheme } from "@tv-ui/component";

createRenderer().render(() => (
  <ThemeProvider theme={{ ...darkTheme, caret: { blink: false } }}>
    <Input label="Name" />
  </ThemeProvider>
));
