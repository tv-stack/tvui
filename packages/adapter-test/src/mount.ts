import { children, createComponent, createRenderEffect, createRoot, flush, type Element } from "solid-js";
import { HostProvider } from "@tvui-kit/base";
import { createTestHost, type TestHost } from "./adapter";
import { TestNode } from "./node";

export interface Mounted {
  /** The first node `ui` rendered. */
  root: TestNode;
  /** Every top-level node `ui` rendered. */
  roots: TestNode[];
  host: TestHost;
  dispose(): void;
}

/** Renders `ui` with the test adapter, runs pending updates and autofocus, and returns its nodes. */
export async function mount(ui: () => Element, host: TestHost = createTestHost()): Promise<Mounted> {
  const { roots, dispose } = createRoot((dispose) => {
    const resolved = children(() =>
      createComponent(HostProvider, {
        adapter: host,
        get children() {
          return ui();
        },
      }),
    );
    const roots = () => [resolved()].flat(Infinity).filter((n): n is TestNode => n instanceof TestNode);
    // Observe the whole tree, as a renderer does: Solid 2 does not update computations nobody observes.
    const visit = (node: TestNode): void => node.children.forEach(visit);
    createRenderEffect(
      () => roots().forEach(visit),
      () => {},
    );
    return { roots, dispose };
  });
  flush();
  await Promise.resolve();
  const list = roots();
  if (!list[0]) throw new Error("mount: the UI rendered no host node");
  return { root: list[0], roots: list, host, dispose };
}
