import { createComponent, type Element } from "solid-js";
import { createRenderer as createSolidRenderer } from "@solidtv/solid";
import { HostProvider, extendAdapter, type HostAdapterExtension } from "@tvui-kit/base";
import { solidtv } from "./adapter";

/**
 * @solidtv/solid's `createRenderer`, with the same arguments and result, except that `render`
 * mounts the app under `<HostProvider adapter={solidtv}>`, so every tvui-kit component in it
 * draws through @solidtv/solid.
 */
export function createRenderer(...args: Parameters<typeof createSolidRenderer>): ReturnType<typeof createSolidRenderer> {
  const created = createSolidRenderer(...args);
  const render = (code: () => Element) =>
    created.render(() =>
      createComponent(HostProvider, {
        adapter: solidtv,
        get children() {
          return code();
        },
      }),
    );
  return { ...created, render };
}

/**
 * {@link createRenderer} with the adapter's opt-in extensions added, each from its own module:
 * `createRendererWith([overlay, rightClick, clipboard], options, target)`. An app that uses none
 * calls `createRenderer` and pays for none.
 */
export function createRendererWith(
  extensions: HostAdapterExtension[],
  ...args: Parameters<typeof createSolidRenderer>
): ReturnType<typeof createSolidRenderer> {
  const created = createSolidRenderer(...args);
  const adapter = extendAdapter(solidtv, ...extensions);
  const render = (code: () => Element) =>
    created.render(() =>
      createComponent(HostProvider, {
        adapter,
        get children() {
          return code();
        },
      }),
    );
  return { ...created, render };
}
