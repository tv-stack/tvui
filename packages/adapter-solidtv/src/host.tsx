/** @jsxImportSource @solidtv/solid */
import { omit, runWithOwner, type Element } from "solid-js";
import { isFocused, type ElementNode } from "@solidtv/solid";
import { Column, Row, VirtualColumn, VirtualRow } from "@solidtv/solid/primitives";
import type { BoxProps, FocusableProps, ListProps, TextProps, VirtualListProps } from "@tvui-kit/base";
import { toNodeProps } from "./translate";

// The focus manager and useMouse call handlers under their owner, where Solid 2.0 refuses signal
// writes; app callbacks run with none, as an ordinary event handler runs.
const call = <A extends unknown[]>(fn: ((...args: A) => void) | undefined, ...args: A) => {
  if (fn) runWithOwner(null, () => fn(...args));
};

/** A kit box as a @solidtv/solid `<view>`. */
export function Box(props: BoxProps): Element {
  return <view {...toNodeProps(props)} />;
}

/** Kit text as a @solidtv/solid `<text>`: `width` is the wrap width. */
export function Text(props: TextProps): Element {
  const rest = omit(props as TextProps & { maxWidth?: number }, "width", "children");
  return (
    <text {...(rest as object)} maxWidth={props.width} contain={props.width === undefined ? undefined : "width"}>
      {props.children as string}
    </text>
  );
}

/**
 * A focusable kit box: Enter, or a click from useMouse, calls `onPress`. `disabled` sets
 * @solidtv/solid's `skipFocus` (Row, Column and Grid navigation skip it) and the `$disabled` state;
 * `label` is what the announcer reads.
 */
export function Focusable(props: FocusableProps): Element {
  const rest = omit(props, "onPress", "disabled", "label", "onFocusChange", "states", "onMouseClick", "onEnter", "onFocusChanged");
  const press = () => {
    if (!props.disabled) call(props.onPress);
  };
  return (
    <view
      {...toNodeProps(rest)}
      skipFocus={!!props.disabled}
      announce={props.label}
      states={{ ...props.states, $disabled: !!props.disabled }}
      onEnter={function (this: ElementNode, ...args: unknown[]) {
        // A handler of the app's own (a @solidtv/solid prop) runs first and may consume Enter.
        if ((props.onEnter as Function | undefined)?.apply(this, args)) return true;
        press();
        return true;
      }}
      // useMouse calls this for a click on the focused node. Pressing here, not through the
      // synthetic Enter useMouse would otherwise send a tick later, keeps a click synchronous.
      onMouseClick={function (this: ElementNode, event, node) {
        props.onMouseClick?.call(this, event, node);
        if (props.disabled) return;
        if (!isFocused(node)) node.setFocus();
        press();
      }}
      onFocusChanged={function (this: ElementNode, hasFocus, ...args) {
        props.onFocusChanged?.call(this, hasFocus, ...args);
        call(props.onFocusChange, hasFocus);
      }}
    />
  );
}

/** A kit list as @solidtv/solid's `Row` (horizontal) or `Column` (vertical). */
export function List(props: ListProps): Element {
  const rest = omit(props, "orientation", "onSelectedChange", "onSelectedChanged");
  const native = toNodeProps(rest as BoxProps);
  const onSelectedChanged = function (this: ElementNode, index: number, ...args: unknown[]) {
    (props.onSelectedChanged as Function | undefined)?.call(this, index, ...args);
    call(props.onSelectedChange, index);
  };
  return props.orientation === "vertical" ? (
    <Column {...native} onSelectedChanged={onSelectedChanged} />
  ) : (
    <Row {...native} onSelectedChanged={onSelectedChanged} />
  );
}

/** A kit virtual list as @solidtv/solid's `VirtualRow` or `VirtualColumn`. */
export function VirtualList<T>(props: VirtualListProps<T>): Element {
  const rest = omit(props, "orientation", "onSelectedChange", "onSelectedChanged");
  const native = toNodeProps(rest as unknown as BoxProps) as unknown as Parameters<typeof VirtualRow<T>>[0];
  const onSelectedChanged = function (this: ElementNode, index: number, ...args: unknown[]) {
    (props.onSelectedChanged as Function | undefined)?.call(this, index, ...args);
    call(props.onSelectedChange, index);
  };
  return props.orientation === "vertical" ? (
    <VirtualColumn {...native} onSelectedChanged={onSelectedChanged} />
  ) : (
    <VirtualRow {...native} onSelectedChanged={onSelectedChanged} />
  );
}
