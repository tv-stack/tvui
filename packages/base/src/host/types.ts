import type { Accessor, Component, Element } from "solid-js";
import type { Color, Easing, Orientation } from "@tvui-kit/core";

/**
 * Where an adapter names its node type, through declaration merging:
 * `interface HostNodeType { node: ElementNode }` in @tvui-kit/adapter-solidtv.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface HostNodeType {}

/**
 * A node an adapter's renderer draws, as `ref` hands it over: an `ElementNode` under
 * @tvui-kit/adapter-solidtv, `object` when no adapter names one. Kit code treats it as opaque
 * and passes it back to the adapter.
 */
export type HostNode = HostNodeType extends { node: infer N } ? N : object;

/** A `ref`: a variable to assign the node to, or a function to call with it. */
export type HostRef = HostNode | ((node: HostNode) => void);

/**
 * `Omit` that keeps every other prop. TypeScript's `Omit` collapses a type with a string index
 * signature (which an adapter's merged props may bring) into the index signature alone.
 */
export type OmitProps<T, K extends PropertyKey> = { [P in keyof T as Exclude<P, K>]: T[P] };

/** The states a component's style can react to. `$focus` is set by the adapter's focus engine. */
export type StateName = "$focus" | "$pressed" | "$disabled";

/** Space inside a box: all sides, `[vertical, horizontal]`, or `[top, right, bottom, left]`. */
export type Padding = number | readonly [vertical: number, horizontal: number] | readonly [top: number, right: number, bottom: number, left: number];

export interface Border {
  width: number;
  color: Color;
}

/**
 * What every adapter can draw and lay out. Kept to what all of them share: one-line flex
 * (no wrap, no percentages), translate plus uniform scale, rectangular clips.
 */
export interface BoxStyle {
  /** Position in the parent, in stage pixels (1920x1080 by default). Ignored inside a flex parent on its main axis. */
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  /** Lays the children out in one line along this axis. Without it, children sit at their own `x`/`y`. Read once. */
  direction?: "row" | "column";
  /** Space between children in a line. */
  gap?: number;
  padding?: Padding;
  /** Placement of the children along the line. */
  justify?: "start" | "center" | "end" | "space-between";
  /** Placement of the children across the line. */
  align?: "start" | "center" | "end";
  /** Share of the parent line's free space this box takes; 0 keeps its own size. */
  grow?: number;
  /** Fill. */
  color?: Color;
  /** Corner radius, in pixels. */
  radius?: number;
  border?: Border;
  /** Opacity, 0 to 1. */
  alpha?: number;
  /** Uniform scale about the center. */
  scale?: number;
  /** Cuts children off at the box's bounds. */
  clip?: boolean;
  hidden?: boolean;
}

/** The properties a transition can animate. */
export type TransitionProp = "x" | "y" | "width" | "height" | "scale" | "alpha" | "color";

export interface Motion {
  /** In milliseconds. */
  duration: number;
  /** Default: the adapter's own, usually `"ease-out"`. */
  easing?: Easing;
}

/** Look for every state at once: the base values plus one override per state. */
export type BoxStyleSheet = BoxStyle & { [S in StateName]?: BoxStyle };

/**
 * Props an adapter adds to every box through declaration merging. Empty here; for example
 * @tvui-kit/adapter-solidtv merges in @solidtv/solid's own node props. They are not portable.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface BoxPropsExtra {}

/** A rectangle: layout, fill, border, opacity, scale, state styles and transitions. */
export interface BoxProps extends BoxStyle, BoxPropsExtra {
  /** Base look plus `$focus`, `$pressed` and `$disabled` overrides. Props set directly win over it. */
  style?: BoxStyleSheet;
  /** States set from outside; `$focus` is the focus engine's. */
  states?: { $pressed?: boolean; $disabled?: boolean };
  transition?: { [P in TransitionProp]?: Motion };
  /** Receives the adapter's {@link HostNode}. */
  ref?: HostRef;
  children?: Element;
}

/** Props an adapter adds to every text through declaration merging. */
// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface TextPropsExtra {}

/** One run of text. */
export interface TextProps extends TextPropsExtra {
  x?: number;
  y?: number;
  /** Wraps at this width. */
  width?: number;
  /** With `width`: at most this many lines, the last one cut short. */
  maxLines?: number;
  fontFamily?: string;
  fontSize?: number;
  lineHeight?: number;
  color?: Color;
  alpha?: number;
  ref?: HostRef;
  children?: string | number | Element;
}

/** A box that takes focus and is pressed with Enter or a pointer click. */
export interface FocusableProps extends BoxProps {
  /** Called on Enter while it has focus, and on a pointer click. */
  onPress?: () => void;
  /** Ignores Enter, hover and click, is skipped by list navigation and gets the `$disabled` state. */
  disabled?: boolean;
  /** Spoken when it receives focus. */
  label?: string;
  /** Takes focus when it mounts. */
  autofocus?: boolean;
  /** Called with `true` when it receives focus and `false` when it loses it. */
  onFocusChange?: (focused: boolean) => void;
}

export type ListScroll = "auto" | "edge" | "always" | "none";

/** A focus group: the arrow keys along `orientation` move focus between its children. */
export interface ListProps extends OmitProps<BoxProps, "direction"> {
  /** `horizontal` moves focus with Left/Right; `vertical` with Up/Down. Read once. Default `horizontal`. */
  orientation?: Orientation;
  /** Index of the child that takes focus when the list does. Default 0. */
  selected?: number;
  /** Past the last child, continue at the first, and the other way round. */
  wrap?: boolean;
  /** When the list scrolls to keep the focused child in view. Default `auto`. */
  scroll?: ListScroll;
  autofocus?: boolean;
  /** Called with the index of the child that gets focus. */
  onSelectedChange?: (index: number) => void;
}

/** A list that renders only the items near the selection. */
export interface VirtualListProps<T> extends OmitProps<ListProps, "children"> {
  each: readonly T[] | undefined | null | false;
  /** How many items are on screen at once. */
  displaySize: number;
  /** How many extra items are kept mounted on each side. */
  bufferSize?: number;
  /** With `scroll="auto"`: the slot the selection stays in while the list scrolls. */
  scrollIndex?: number;
  /** Called when the selection comes within `onEndReachedThreshold` items of the end. */
  onEndReached?: () => void;
  onEndReachedThreshold?: number;
  children: (item: Accessor<T>, index: Accessor<number>) => Element;
}

export interface PointerOptions {
  /** `false` turns the pointer off for the whole app; an accessor turns it on and off at runtime. Default `true`. */
  enabled?: boolean | Accessor<boolean>;
  /** The node whose subtree the pointer hit-tests. Default: the app's root node. */
  root?: HostNode;
  /** At most one hover per this many milliseconds while the pointer moves. Default 100. */
  throttle?: number;
  /** Hit-test children drawn outside their parent's bounds as well; only a clipping box cuts a subtree off. Default `false`. */
  respectClipping?: boolean;
}

export interface AnnounceOptions {
  /** Stop what is being spoken first. Default `false`: queue after it. */
  interrupt?: boolean;
}

/**
 * The contract between tvui-kit and a TV UI library. An adapter supplies these host components
 * and services; every kit component is built from them and from nothing else.
 */
export interface HostAdapter {
  /** For messages and diagnostics, e.g. `"solidtv"`. */
  readonly name: string;
  Box: Component<BoxProps>;
  Text: Component<TextProps>;
  Focusable: Component<FocusableProps>;
  List: Component<ListProps>;
  VirtualList: <T>(props: VirtualListProps<T>) => Element;
  /** Turns on pointer input (hover focuses, click presses, the wheel steps lists). Called under an owner. */
  usePointer(options: PointerOptions): void;
  /** Speaks `message` through the platform's screen reader, when one is on. */
  announce(message: string, options?: AnnounceOptions): void;
  /** Moves focus to `node`, a {@link HostNode} from a `ref`. */
  focus(node: HostNode): void;
}
