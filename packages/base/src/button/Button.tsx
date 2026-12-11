import { Focusable, type FocusableProps } from "../host";

export interface ButtonProps extends FocusableProps {}

/**
 * An unstyled, focusable control: Enter, or a pointer click, calls `onPress`. With `usePointer`
 * running, hovering it moves focus to it. Layout and look come from the props you pass.
 */
export function Button(props: ButtonProps) {
  return <Focusable {...props} />;
}
