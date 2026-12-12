// The stage's size, which blocks lay out to (`useViewport`), and menus and dialogs place themselves on.
import { Config, rootNode } from "@solidtv/solid";

/**
 * The stage's size: the app's top node, else the renderer's options, else 1920x1080. It is fixed while
 * the renderer runs: @solidtv/renderer takes `appWidth` and `appHeight` only when it starts.
 */
export function viewport(): { width: number; height: number } {
  const options = Config.rendererOptions as { appWidth?: number; appHeight?: number } | undefined;
  return {
    width: rootNode?.width || options?.appWidth || 1920,
    height: rootNode?.height || options?.appHeight || 1080,
  };
}
