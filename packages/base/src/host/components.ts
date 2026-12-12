import { createComponent, type Component, type Element } from "solid-js";
import { useHost } from "./context";
import type {
  AnnounceOptions,
  BoxProps,
  FocusableProps,
  FocusScopeProps,
  HostNode,
  HostAdapter,
  HostAdapterExtension,
  HostClipboard,
  HostLayout,
  HostImageProps,
  ListProps,
  OverlayProps,
  PointerOptions,
  TextFont,
  TextInputHandle,
  TextInputSession,
  TextProps,
  VirtualListProps,
} from "./types";

/** A rectangle, drawn by the active adapter. See {@link BoxProps}. */
export function Box(props: BoxProps): Element {
  return createComponent(useHost().Box, props);
}

/** One run of text, drawn by the active adapter. */
export function Text(props: TextProps): Element {
  return createComponent(useHost().Text, props);
}

/** A box that takes focus and is pressed with Enter or a pointer click. */
export function Focusable(props: FocusableProps): Element {
  return createComponent(useHost().Focusable, props);
}

/** The adapter's focus group, laid out in one line. Exported from the kit as `List`. */
export function HostList(props: ListProps): Element {
  return createComponent(useHost().List, props);
}

/** The adapter's virtualised focus group. Exported from the kit as `VirtualList`. */
export function HostVirtualList<T>(props: VirtualListProps<T>): Element {
  return createComponent(useHost().VirtualList as (p: VirtualListProps<T>) => Element, props);
}

/**
 * Speaks `message` through the platform's screen reader, when one is on. Call it during
 * setup (it reads the adapter from context) and keep the function: `const say = useAnnounce()`.
 */
export function useAnnounce(): (message: string, options?: AnnounceOptions) => void {
  const host = useHost();
  return (message, options) => host.announce(message, options);
}

/** Moves focus to a node from a `ref`. Call during setup and keep the function, like {@link useAnnounce}. */
export function useFocus(): (node: HostNode) => void {
  const host = useHost();
  return (node) => host.focus(node);
}

/**
 * Turns on mouse and pointer input (an LG Magic Remote, a desktop mouse, touch) for the app:
 * hovering a component moves focus to it, a click presses it like Enter, and the wheel moves
 * lists like the arrow keys. Call it once, inside the app, under the adapter's focus manager.
 * Components keep working with the remote alone when it is never called.
 */
export function usePointer(options: PointerOptions = {}): void {
  useHost().usePointer(options);
}

/**
 * Measures text as the adapter draws it: returns `(text, font) => width`, in stage pixels. Call it
 * during setup and keep the function, like {@link useAnnounce}.
 */
export function useMeasureText(): (text: string, font: TextFont) => number {
  const host = useHost();
  return (text, font) => host.measureText(text, font);
}

/**
 * Opens the platform's text entry (on-screen keyboard, input method, paste) for a field: returns
 * `(session) => handle | null`. Call it during setup and keep the function; call the function from
 * the key or click that starts editing. See {@link HostAdapter.openTextInput}.
 */
export function useTextInput(): (session: TextInputSession) => TextInputHandle | null {
  const host = useHost();
  return (session) => host.openTextInput(session);
}

/**
 * Draws its children above the whole app, at stage coordinates (see {@link OverlayProps}). Nothing
 * when the adapter has no overlay.
 */
export function Overlay(props: OverlayProps): Element {
  const host = useHost();
  return host.Overlay ? createComponent(host.Overlay, props) : null;
}

/**
 * Where a node is on the stage: returns `(node) => layout | null` (null when the adapter cannot
 * tell). Call it during setup and keep the function, like {@link useAnnounce}.
 */
export function useBounds(): (node: HostNode) => HostLayout | null {
  const host = useHost();
  return (node) => host.bounds?.(node) ?? null;
}

/**
 * The stage's size: returns `() => { width, height }` (1920x1080 when the adapter cannot tell). Call
 * it during setup and keep the function, like {@link useAnnounce}.
 */
export function useStageSize(): () => { width: number; height: number } {
  const host = useHost();
  return () => host.stageSize?.() ?? { width: 1920, height: 1080 };
}

/**
 * A box that holds focus for a layer (see {@link FocusScopeProps}). A plain {@link Box} when the
 * adapter has no focus scope: no keys, no trap.
 */
export function FocusScope(props: FocusScopeProps): Element {
  const host = useHost();
  return createComponent((host.FocusScope ?? host.Box) as Component<FocusScopeProps>, props);
}

/** The stage's size: returns `() => { width, height }` (1920x1080 when the adapter cannot tell). Call it during setup. */
export function useViewport(): () => { width: number; height: number } {
  const host = useHost();
  return () => host.viewport?.() ?? { width: 1920, height: 1080 };
}

/** The node that has focus now: returns `() => node | null`. Call it during setup and keep the function. */
export function useActiveNode(): () => HostNode | null {
  const host = useHost();
  return () => host.activeNode?.() ?? null;
}

/**
 * Returns `(node) => boolean`: whether giving the node focus lands on something focusable, without
 * moving focus. `true` when the adapter cannot tell. Call it during setup.
 */
export function useHasFocusable(): (node: HostNode) => boolean {
  const host = useHost();
  return (node) => host.hasFocusable?.(node) ?? true;
}

/**
 * Draws an image in a box (see {@link HostImageProps}). Nothing when the adapter has no images: check
 * with {@link useHasImages} to draw a fallback instead.
 */
export function HostImage(props: HostImageProps): Element {
  const host = useHost();
  return host.Image ? createComponent(host.Image, props) : null;
}

/** Whether the adapter draws images. Call it during setup. */
export function useHasImages(): boolean {
  return !!useHost().Image;
}

/** The adapter's clipboard, or `null` when it has none. Call it during setup. */
export function useClipboard(): HostClipboard | null {
  return useHost().clipboard ?? null;
}

/** `adapter` with `extensions` added, in order: `extendAdapter(solidtv, overlay, clipboard)`. */
export function extendAdapter(adapter: HostAdapter, ...extensions: HostAdapterExtension[]): HostAdapter {
  return extensions.reduce((a, extend) => extend(a), adapter);
}
