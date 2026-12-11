// NewOmit, not Omit: ElementNode has a string index signature that Omit collapses every prop into.
import type { NewOmit } from "@solidtv/solid";
import { createSignal, omit, type Accessor } from "solid-js";
import { Button, type ButtonProps } from "../button";

export interface ToggleStateProps {
  /** Controlled pressed state. When set, the toggle only changes through `onPressedChange`. */
  pressed?: boolean;
  /** Initial state when uncontrolled. */
  defaultPressed?: boolean;
  /** Called with the next state on every press. */
  onPressedChange?: (pressed: boolean) => void;
}

/** Pressed state that is controlled when `props.pressed` is set, else held internally. */
export function createToggle(props: ToggleStateProps): [pressed: Accessor<boolean>, toggle: () => void] {
  const [own, setOwn] = createSignal(!!props.defaultPressed);
  const pressed = () => props.pressed ?? own();
  const toggle = () => {
    const next = !pressed();
    if (props.pressed === undefined) setOwn(next);
    props.onPressedChange?.(next);
  };
  return [pressed, toggle];
}

export interface ToggleProps extends ToggleStateProps, NewOmit<ButtonProps, "onPress"> {}

/** An unstyled two-state button. Enter flips it; it carries the `$pressed` state and announces "on" or "off". */
export function Toggle(props: ToggleProps) {
  const [pressed, toggle] = createToggle(props);
  const rest = omit(props, "pressed", "defaultPressed", "onPressedChange", "label");
  return (
    <Button
      states={{ $pressed: pressed(), $disabled: !!props.disabled }}
      {...rest}
      label={props.label === undefined ? undefined : `${props.label}, ${pressed() ? "on" : "off"}`}
      onPress={toggle}
    />
  );
}
