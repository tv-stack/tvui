import { createSignal, omit, untrack, type Accessor } from "solid-js";
import { stateLabel, toggleState, type ToggleStateProps } from "@tvui-kit/core";
import { Button, type ButtonProps } from "../button";
import type { OmitProps } from "../host";

export type { ToggleStateProps } from "@tvui-kit/core";

/** Pressed state that is controlled when `props.pressed` is set, else held internally. */
export function createToggle(props: ToggleStateProps): [pressed: Accessor<boolean>, toggle: () => void] {
  const [own, setOwn] = createSignal(untrack(() => !!props.defaultPressed));
  const state = toggleState(props, { get: own, set: (v) => setOwn(v) });
  return [state.pressed, state.toggle];
}

export interface ToggleProps extends ToggleStateProps, OmitProps<ButtonProps, "onPress"> {}

/** An unstyled two-state button. Enter flips it; it carries the `$pressed` state and announces "on" or "off". */
export function Toggle(props: ToggleProps) {
  const [pressed, toggle] = createToggle(props);
  const rest = omit(props, "pressed", "defaultPressed", "onPressedChange", "label", "states");
  return (
    <Button
      {...rest}
      states={{ ...props.states, $pressed: pressed() }}
      label={stateLabel(props.label, pressed())}
      onPress={toggle}
    />
  );
}
