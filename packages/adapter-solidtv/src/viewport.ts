// The stage's size, shared by the overlay and focus-scope extensions: both add `viewport`, so menus
// (overlay only) and dialogs (with a focus scope) place themselves on the same stage.
import { Config, rootNode } from "@solidtv/solid";

/** The stage's size: the app's top node, else the renderer's options, else 1920x1080. */
export function viewport(): { width: number; height: number } {
  const options = Config.rendererOptions as { appWidth?: number; appHeight?: number } | undefined;
  return {
    width: rootNode?.width || options?.appWidth || 1920,
    height: rootNode?.height || options?.appHeight || 1080,
  };
}
