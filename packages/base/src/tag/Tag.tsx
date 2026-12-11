import { createSignal, omit, untrack, type Element } from "solid-js";
import { stateLabel, toggleState, type ToggleStateProps } from "@tvui-kit/core";
import { Box, Focusable, type FocusableProps, type OmitProps } from "../host";

export interface TagProps extends ToggleStateProps, OmitProps<FocusableProps, "children" | "onPress"> {
  /** The tag's content: its text, an icon. */
  children?: Element;
  /** Called on Enter or a click: a tag that opens its category. */
  onPress?: () => void;
  /**
   * Called to remove the tag: Delete or Backspace while it has focus; and Enter or a click when it
   * is neither selectable nor pressable (a list of removable tags).
   */
  onRemove?: () => void;
  /**
   * Makes the tag a control: it takes focus. Default: a tag is a control when it is selectable
   * (`pressed`, `defaultPressed` or `onPressedChange`), pressable (`onPress`) or removable (`onRemove`).
   * Read once.
   */
  interactive?: boolean;
}

/**
 * A short label that categorises or marks content (a genre, `4K`, `Live`), or a chip the user acts on:
 * a filter that is selected or not (with the toggle props, the `$pressed` state), a tag that opens its
 * category (`onPress`), a tag the user removes (`onRemove`). A plain tag is a box; a control is
 * focusable. Layout and look come from the props you pass.
 */
export function Tag(props: TagProps) {
  const selectable = untrack(() => props.pressed !== undefined || props.defaultPressed !== undefined || !!props.onPressedChange);
  const interactive = untrack(() => props.interactive ?? (selectable || !!props.onPress || !!props.onRemove));
  const [own, setOwn] = createSignal(untrack(() => !!props.defaultPressed));
  const state = toggleState(props, { get: own, set: (v) => setOwn(v) });
  const removeOnly = () => !selectable && !props.onPress && !!props.onRemove;
  const label = () => {
    if (props.label === undefined) return undefined;
    if (selectable) return stateLabel(props.label, state.pressed(), "selected");
    return props.onRemove ? `${props.label}, removable` : props.label;
  };
  const rest = omit(props, "pressed", "defaultPressed", "onPressedChange", "onPress", "onRemove", "interactive", "label", "states", "onKeyDown");
  if (!interactive) return <Box {...(rest as object)} />;
  return (
    <Focusable
      {...rest}
      label={label()}
      states={{ ...props.states, $pressed: selectable && state.pressed() }}
      onPress={() => {
        if (selectable) state.toggle();
        props.onPress?.();
        if (removeOnly()) props.onRemove?.();
      }}
      onKeyDown={(e) => {
        if (props.onKeyDown?.(e) === true) return true;
        if ((e.key === "Delete" || e.key === "Backspace") && props.onRemove) {
          props.onRemove();
          return true;
        }
        return false;
      }}
    />
  );
}

