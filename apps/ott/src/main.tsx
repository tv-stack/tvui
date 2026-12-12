// Starts the demo: the renderer on a stage of 1920x1080 or more that covers the window, the theme's
// font, the shaders for rounded corners and borders, and the focus manager that turns keys into navigation.
import { Config, activeElement, loadFonts } from "@solidtv/solid";
import { setupDesktop, stage } from "./desktop";
import { useFocusManager } from "@solidtv/solid/primitives";
import { registerDefaultShaders } from "@solidtv/solid/shaders";
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { hover } from "@tvui-kit/adapter-solidtv/hover";
import { scroll } from "@tvui-kit/adapter-solidtv/scroll";
import { dragScroll } from "@tvui-kit/adapter-solidtv/drag-scroll";
import { darkTheme, usePointer } from "@tvui-kit/component";
import { App } from "./App";
import { Router, appRoot } from "./router";

Config.rendererOptions = { appWidth: stage.width, appHeight: stage.height, deviceLogicalPixelRatio: stage.ratio };
Config.fontSettings.fontFamily = darkTheme.typography.fontFamily;

// `scroll` gives the desktop's scroll bars (see ./scrollbars) the mouse and the wheel; `dragScroll`
// lets the mouse drag the lists whose bar asks for it (the desktop's do).
const { render, renderer } = createRendererWith([hover, scroll, dragScroll], undefined, "app");
registerDefaultShaders(renderer as Parameters<typeof registerDefaultShaders>[0]);

// Roboto 400 from public/fonts: an MSDF atlas for WebGL, the web font for the Canvas2D fallback.
const fonts = `${appRoot}fonts/Roboto-Regular`;
const family = darkTheme.typography.fontFamily;
if ("getCapabilities" in renderer && renderer.getCapabilities().renderMode === "canvas") {
  await renderer.loadFont("canvas", { fontFamily: family, fontUrl: `${fonts}.woff` });
} else {
  await loadFonts([{ type: "msdf", fontFamily: family, atlasUrl: `${fonts}.png`, atlasDataUrl: `${fonts}.json` }]);
}

// Arrows, Enter and Backspace belong to the remote: keep the browser from scrolling or navigating.
addEventListener("keydown", (e) => {
  if (e.key.startsWith("Arrow") || e.key === "Enter" || e.key === " " || e.key === "Backspace") e.preventDefault();
});

render(() => {
  useFocusManager();
  setupDesktop();
  // A mouse or a pointer remote works too: hover shows a hover look and leaves the key focus alone,
  // a click focuses and presses, the wheel scrolls what has a scroll bar and steps the other lists.
  usePointer();
  return <Router>{(props) => <App>{props.children}</App>}</Router>;
});

// For end-to-end checks: the focused node.
Object.assign(globalThis, { __active: activeElement });
