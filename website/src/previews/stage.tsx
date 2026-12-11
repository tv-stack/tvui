// The page inside each preview iframe: one @solidtv/solid app (DOM backend) on a 1920x1080 stage,
// driven by the keyboard like a remote, or by the mouse. Content sits at the left inside TV-safe padding: Columns fill
// their parent, so they cannot be centered. The iframe is 1920x1080 too and <tv-preview> scales it with CSS:
// the DOM renderer measures text in screen pixels, so a deviceLogicalPixelRatio other than 1 breaks layout.
import "@fontsource/roboto/400.css";
import { Config, createRenderer, View } from "@solidtv/solid";
import { useFocusManager } from "@solidtv/solid/primitives";
import { ThemeProvider, darkTheme, lightTheme, usePointer } from "@tvui-kit/component";
import { previews } from "./index";

const params = new URLSearchParams(location.search);
const Preview = previews[params.get("id") ?? ""] ?? (() => <text fontSize={40}>Unknown preview</text>);
const theme = params.get("theme") === "light" ? lightTheme : darkTheme;

// Arrows and Enter belong to the remote: they must not scroll the docs page around the frame.
addEventListener("keydown", (e) => {
  if (e.key.startsWith("Arrow") || e.key === "Enter" || e.key === " ") e.preventDefault();
});

// Text is measured when it renders, so the theme font must be ready first.
await document.fonts.load(`${theme.typography.md.fontSize}px ${theme.typography.fontFamily}`);

// Unstyled (base) text uses the app font, as in an app that sets it once.
Config.fontSettings.fontFamily = theme.typography.fontFamily;

const { render } = createRenderer({ appWidth: 1920, appHeight: 1080 }, "app");
render(() => {
  useFocusManager();
  // Hover focuses, click presses, the wheel steps lists: as in an app with a mouse or Magic Remote.
  usePointer();
  return (
    <ThemeProvider theme={theme}>
      <View width={1920} height={1080} color={theme.colors.background} display="flex" flexBoundary="fixed" alignItems="center" padding={[120, 160]}>
        <Preview />
      </View>
    </ThemeProvider>
  );
});
