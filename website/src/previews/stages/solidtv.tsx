/** @jsxImportSource @solidtv/solid */
// The solidtv stage factory: @solidtv/solid on @solidtv/renderer, drawing on a WebGL canvas (Canvas2D
// where WebGL is missing), as on a TV. The 1920x1080 stage is drawn at the frame's size
// (deviceLogicalPixelRatio, with the screen's own pixel ratio on top) so text stays crisp.
import { Config, loadFonts } from "@solidtv/solid";
import { useFocusManager } from "@solidtv/solid/primitives";
import { registerDefaultShaders } from "@solidtv/solid/shaders";
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { clipboard } from "@tvui-kit/adapter-solidtv/clipboard";
import { hover } from "@tvui-kit/adapter-solidtv/hover";
import { image } from "@tvui-kit/adapter-solidtv/image";
import { overlay } from "@tvui-kit/adapter-solidtv/overlay";
import { focusScope } from "@tvui-kit/adapter-solidtv/focus-scope";
import { pasteFiles } from "@tvui-kit/adapter-solidtv/paste-files";
import { rightClick } from "@tvui-kit/adapter-solidtv/right-click";
import { scroll } from "@tvui-kit/adapter-solidtv/scroll";
import { usePointer } from "@tvui-kit/component";
import { Frame, type StageFactory } from "../frame";

export const start: StageFactory = async ({ Preview, theme, target }) => {
  // The pointer reads the ratio from here to map pointer positions onto the stage.
  Config.rendererOptions = { appWidth: 1920, appHeight: 1080, deviceLogicalPixelRatio: innerWidth / 1920 };
  // Unstyled (base) text uses the app font and the theme's text color, as in an app that sets them once.
  Config.fontSettings.fontFamily = theme.typography.fontFamily;
  Config.fontSettings.color = theme.colors.foreground;

  // The Input pages show the opt-in menus and file paste, the overlay pages dialogs, popovers and
  // notifications, the media pages images and icons, the Scroll Bar pages scrolling: the extensions they need from the adapter.
  const { render, renderer } = createRendererWith([overlay, focusScope, rightClick, hover, clipboard, pasteFiles, image, scroll], undefined, target);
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
    // Hover marks, click focuses and presses, the wheel steps lists: as in an app with a mouse or Magic Remote.
    usePointer();
    // flexBoundary is @solidtv/solid's own: the frame keeps its size whatever its content.
    return <Frame tokens={theme} Preview={Preview} flexBoundary="fixed" />;
  });
};
