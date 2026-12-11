// The page inside each preview iframe: one @solidtv/solid app on @solidtv/renderer, as on a TV.
// The 1920x1080 stage is drawn at the frame's size (deviceLogicalPixelRatio, with the screen's own
// pixel ratio on top) so text stays crisp, and driven by the keyboard like a remote, or the mouse.
// Content sits at the left inside TV-safe padding: Columns fill their parent, so they cannot be centered.
import { Config, createRenderer, loadFonts, View } from "@solidtv/solid";
import { useFocusManager } from "@solidtv/solid/primitives";
import { registerDefaultShaders } from "@solidtv/solid/shaders";
import { ThemeProvider, darkTheme, lightTheme, usePointer } from "@tvui-kit/component";
import { previews } from "./index";

const params = new URLSearchParams(location.search);
const Preview = previews[params.get("id") ?? ""] ?? (() => <text fontSize={40}>Unknown preview</text>);
const theme = params.get("theme") === "light" ? lightTheme : darkTheme;

// Arrows and Enter belong to the remote: they must not scroll the docs page around the frame.
addEventListener("keydown", (e) => {
  if (e.key.startsWith("Arrow") || e.key === "Enter" || e.key === " ") e.preventDefault();
});

// useMouse reads the ratio from here to map pointer positions onto the stage.
Config.rendererOptions = { appWidth: 1920, appHeight: 1080, deviceLogicalPixelRatio: innerWidth / 1920 };
// Unstyled (base) text uses the app font, as in an app that sets it once.
Config.fontSettings.fontFamily = theme.typography.fontFamily;

const { render, renderer } = createRenderer(undefined, "app");
// borderRadius, border and shadow draw through these shader types, as an app registers them at startup.
registerDefaultShaders(renderer as Parameters<typeof registerDefaultShaders>[0]);

// The theme's font, from public/fonts (see FONTS.md): an MSDF atlas for WebGL, the web font for Canvas2D.
const fonts = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/fonts/Roboto-Regular`;
const family = theme.typography.fontFamily;
if ("getCapabilities" in renderer && renderer.getCapabilities().renderMode === "canvas") {
  await renderer.loadFont("canvas", { fontFamily: family, fontUrl: `${fonts}.woff` });
} else {
  await loadFonts([{ type: "msdf", fontFamily: family, atlasUrl: `${fonts}.png`, atlasDataUrl: `${fonts}.json` }]);
}

render(() => {
  useFocusManager();
  // Hover focuses, click presses, the wheel steps lists: as in an app with a mouse or Magic Remote.
  usePointer();
  return (
    <ThemeProvider theme={theme}>
      <View
        width={1920}
        height={1080}
        color={theme.colors.background}
        display="flex"
        flexBoundary="fixed"
        alignItems="center"
        padding={[120, 160]}
      >
        <Preview />
      </View>
    </ThemeProvider>
  );
});
