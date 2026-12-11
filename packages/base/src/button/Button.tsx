import { omit } from "solid-js";
import { View, type NodeProps } from "@solidtv/solid";
// Loads @solidtv/solid's typing for the `announce` prop.
import type {} from "@solidtv/solid/primitives";

declare module "@solidtv/solid" {
  interface ElementNode {
    /** Row, Column and Grid navigation skip a node with this set. @solidtv/solid honours it but does not type it. */
    skipFocus?: boolean;
  }
}

export interface ButtonProps extends NodeProps {
  /** Called when the button has focus and the remote's Enter key is pressed. */
  onPress?: () => void;
  /** Ignores Enter, is skipped by Row/Column navigation and gets the `$disabled` state. */
  disabled?: boolean;
  /** Spoken by the announcer when the button receives focus. */
  label?: string;
}

/** An unstyled, focusable control: Enter calls `onPress`. Layout and look come from the props you pass. */
export function Button(props: ButtonProps) {
  const rest = omit(props, "onPress", "disabled", "label");
  return (
    <View
      skipFocus={!!props.disabled}
      announce={props.label}
      states={{ $disabled: !!props.disabled }}
      {...rest}
      onEnter={() => {
        if (!props.disabled) props.onPress?.();
        return true;
      }}
    />
  );
}
