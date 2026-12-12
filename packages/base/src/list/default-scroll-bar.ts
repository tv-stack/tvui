import { createContext, useContext } from "solid-js";
import type { ScrollBarFeature } from "./List";

/**
 * The scroll bar a block draws for its List when it is given none: set by `ScrollBarProvider`'s
 * `bar` (from `@tvui-kit/base/scroll-bar` or `@tvui-kit/component/scroll-bar`). Its own module, so an
 * app that uses no block carries none of it. `null` is none (Solid refuses `undefined` as a value).
 */
export const DefaultScrollBarContext = createContext<ScrollBarFeature | null>(null);

/**
 * The scroll bar a block's List draws: its own `scrollBar` prop, else the app's default (the
 * `bar` of the nearest `ScrollBarProvider`), else none. Read it in the block's setup, and call the
 * accessor where the bar is drawn: `const bar = useScrollBar(() => props.scrollBar)`, then
 * `<Show when={bar()}>`. On a TV the app sets no default, so the block draws what it drew before.
 */
export function useScrollBar(own?: () => ScrollBarFeature | undefined): () => ScrollBarFeature | undefined {
  const fallback = useContext(DefaultScrollBarContext);
  return () => own?.() ?? fallback ?? undefined;
}
