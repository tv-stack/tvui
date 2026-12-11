import { createComponent, createContext, useContext, type Element } from "solid-js";
import type { HostAdapter } from "./types";

const HostContext = createContext<HostAdapter | null>(null);

export interface HostProviderProps {
  adapter: HostAdapter;
  children?: Element;
}

/** Makes `adapter` the TV UI library every kit component below renders with. */
export function HostProvider(props: HostProviderProps): Element {
  return createComponent(HostContext, {
    get value() {
      return props.adapter;
    },
    get children() {
      return props.children;
    },
  });
}

/** The nearest adapter. Throws when there is none: kit components cannot draw without one. */
export function useHost(): HostAdapter {
  const adapter = useContext(HostContext);
  if (!adapter)
    throw new Error(
      "tvui-kit: no adapter. Render the app with an adapter's render(), e.g. createRenderer() from @tvui-kit/adapter-solidtv, or wrap it in <HostProvider adapter={…}>.",
    );
  return adapter;
}
