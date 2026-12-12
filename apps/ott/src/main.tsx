// Starts the demo: the renderer on a 1920x1080 stage scaled to the window, the theme's font, the
// shaders for rounded corners and borders, and the focus manager that turns keys into navigation.
import { Config, activeElement, loadFonts } from "@solidtv/solid";
import { setupDesktop, stageRatio } from "./desktop";
import { useFocusManager } from "@solidtv/solid/primitives";
import { registerDefaultShaders } from "@solidtv/solid/shaders";
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { hover } from "@tvui-kit/adapter-solidtv/hover";
import { scroll } from "@tvui-kit/adapter-solidtv/scroll";
import { darkTheme, usePointer } from "@tvui-kit/component";
import { App } from "./App";
import { appRoot } from "./router";

Config.rendererOptions = { appWidth: 1920, appHeight: 1080, deviceLogicalPixelRatio: stageRatio() };
Config.fontSettings.fontFamily = darkTheme.typography.fontFamily;

// `scroll` gives the desktop's scroll bars (see ./scrollbars) the mouse and the wheel.
const { render, renderer } = createRendererWith([hover, scroll], undefined, "app");
registerDefaultShaders(renderer as Parameters<typeof registerDefaultShaders>[0]);

// Roboto 400 from public/fonts: an MSDF atlas for WebGL, the web font for the Canvas2D fallback.
const fonts = `${appRoot}fonts/Roboto-Regular`;
const family = darkTheme.typography.fontFamily;
if ("getCapabilities" in renderer && renderer.getCapabilities().renderMode === "canvas") {
  await renderer.loadFont("canvas", { fontFamily: family, fontUrl: `${fonts}.woff` });
} else {
  await loadFonts([{ type: "msdf", fontFamily: family, atlasUrl: `${fonts}.png`, atlasDataUrl: `${fonts}.json` }]);
}

// Arrows, Enter and Backspace belong to the remote: keep the page from scrolling or navigating (key
// mode scrolls the page itself, to the focused control).
addEventListener("keydown", (e) => {
  if (e.key.startsWith("Arrow") || e.key === "Enter" || e.key === " " || e.key === "Backspace") e.preventDefault();
});

render(() => {
  useFocusManager();
  // First, so the page takes the wheel while it can still scroll, before the scroll bars and the lists.
  setupDesktop(document.getElementById("app")!);
  // A mouse or a pointer remote works too: hover focuses, click presses, the wheel scrolls what has a
  // scroll bar and steps the other lists.
  usePointer();
  return <App />;
});

// For end-to-end checks: the focused node.
Object.assign(globalThis, { __active: activeElement });
