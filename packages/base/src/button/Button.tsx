import { omit, runWithOwner } from "solid-js";
import { View, isFocused, type ElementNode, type NodeProps } from "@solidtv/solid";
// Loads @solidtv/solid's typing for the `announce` prop.
import type {} from "@solidtv/solid/primitives";

declare module "@solidtv/solid" {
  interface ElementNode {
    /** Row, Column and Grid navigation skip a node with this set. @solidtv/solid honours it but does not type it. */
    skipFocus?: boolean;
  }
}

export interface ButtonProps extends NodeProps {
  /** Called on Enter while the button has focus, and on a pointer click (see `usePointer`). */
  onPress?: () => void;
  /** Ignores Enter, hover and click, is skipped by Row/Column navigation and gets the `$disabled` state. */
  disabled?: boolean;
  /** Spoken by the announcer when the button receives focus. */
  label?: string;
}

/**
 * An unstyled, focusable control: Enter, or a pointer click, calls `onPress`. With `usePointer`
 * running, hovering it moves focus to it. Layout and look come from the props you pass.
 */
export function Button(props: ButtonProps) {
  const rest = omit(props, "onPress", "disabled", "label", "onMouseClick");
  // The focus manager and useMouse call handlers under their owner, where Solid 2.0 refuses
  // signal writes; run onPress with none, as an ordinary event handler runs.
  const press = () => {
    if (!props.disabled && props.onPress) runWithOwner(null, props.onPress);
  };
  return (
    <View
      skipFocus={!!props.disabled}
      announce={props.label}
      states={{ $disabled: !!props.disabled }}
      {...rest}
      onEnter={() => {
        press();
        return true;
      }}
      // useMouse calls this for a click on the focused button. Pressing here, not through the
      // synthetic Enter useMouse would otherwise send a tick later, keeps a click synchronous.
      onMouseClick={function (this: ElementNode, event, node) {
        props.onMouseClick?.call(this, event, node);
        if (props.disabled) return;
        if (!isFocused(node)) node.setFocus();
        press();
      }}
    />
  );
}
