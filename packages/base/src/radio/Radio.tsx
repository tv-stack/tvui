import { createContext, createSignal, omit, onCleanup, untrack, useContext, type Accessor } from "solid-js";
import { radioLabel } from "@tvui-kit/core";
import { Focusable, HostList, type FocusableProps, type ListProps, type OmitProps } from "../host";

/** What a group shares with its radios. */
export interface RadioGroupContext<V = unknown> {
  /** The checked value, or `undefined` for none. */
  value: Accessor<V | undefined>;
  /** Checks `value`, as OK or a click on its radio does. */
  select(value: V): void;
  disabled: Accessor<boolean>;
  /** Checks the radio that receives focus. */
  followFocus: Accessor<boolean>;
  /** Adds a radio in mount order; returns its place and a function that takes it out. */
  register(value: V): [index: Accessor<number>, unregister: () => void];
  count: Accessor<number>;
  /** The checked radio's place in mount order, or -1. */
  checkedIndex: Accessor<number>;
}

const RadioContext = createContext<RadioGroupContext | null>(null);

/** The nearest group, or `null` for a radio on its own. */
export const useRadioGroup = <V,>(): RadioGroupContext<V> | null => useContext(RadioContext) as RadioGroupContext<V> | null;

export interface RadioGroupStateProps<V> {
  /** Controlled checked value. `null` checks none. */
  value?: V | null;
  /** Initial checked value when uncontrolled. */
  defaultValue?: V | null;
  /** Called with the value of the radio checked by OK, a click or a tap (or by focus, with `followFocus`). */
  onValueChange?: (value: V) => void;
  /** Disables every radio of the group. */
  disabled?: boolean;
  /**
   * Checks the radio that gets focus, as a desktop radio group does with the arrows. Default
   * `false`: on a TV the arrows only move focus, and OK checks.
   */
  followFocus?: boolean;
}

/** A group's checked value, controlled or not, and the registry its radios count themselves in. */
export function createRadioGroup<V>(props: RadioGroupStateProps<V>): RadioGroupContext<V> {
  // Boxed: a value of any type, functions included, fits a signal this way.
  const [own, setOwn] = createSignal<{ v: V | undefined }>({ v: untrack(() => props.defaultValue ?? undefined) });
  // Radios count themselves in as they are made: a write during their setup.
  const [keys, setKeys] = createSignal<{ v: V }[]>([], { ownedWrite: true });
  const value = () => (props.value !== undefined ? (props.value ?? undefined) : own().v);
  return {
    value,
    select(next) {
      if (untrack(() => props.disabled)) return;
      if (untrack(value) === next) return;
      if (untrack(() => props.value) === undefined) setOwn({ v: next });
      props.onValueChange?.(next);
    },
    disabled: () => !!props.disabled,
    followFocus: () => !!props.followFocus,
    register(v) {
      // A key of its own, so two radios with one value still count twice.
      const key = { v };
      setKeys((list) => [...list, key]);
      return [() => keys().indexOf(key), () => setKeys((list) => list.filter((k) => k !== key))];
    },
    count: () => keys().length,
    checkedIndex: () => {
      const v = value();
      return v === undefined ? -1 : keys().findIndex((k) => k.v === v);
    },
  };
}

export interface RadioGroupProps<V> extends RadioGroupStateProps<V>, OmitProps<ListProps, "selected" | "onSelectedChange"> {}

/**
 * A group of radios: one at most is checked. A focus group (a List) along `orientation`
 * (default `vertical`): the arrows move between its radios, OK checks the focused one, and focus
 * entering the group lands on the checked radio. The radios are its children, in any layout.
 */
export function RadioGroup<V>(props: RadioGroupProps<V>) {
  const group = createRadioGroup<V>(props);
  const rest = omit(props, "value", "defaultValue", "onValueChange", "disabled", "followFocus", "children");
  return (
    <RadioContext value={group as RadioGroupContext}>
      {/* Focus entering the group lands on the checked radio (the radios are the list's children). */}
      <HostList orientation="vertical" {...rest} selected={Math.max(0, group.checkedIndex())}>
        {props.children}
      </HostList>
    </RadioContext>
  );
}

export interface RadioStateProps {
  /** A radio on its own: controlled checked state. */
  checked?: boolean;
  /** A radio on its own: initial state when uncontrolled. */
  defaultChecked?: boolean;
  /** A radio on its own: called with `true` when OK, a click or a tap checks it. A radio is not unchecked by a press. */
  onCheckedChange?: (checked: boolean) => void;
}

export interface RadioProps<V = unknown> extends RadioStateProps, OmitProps<FocusableProps, "onPress" | "label"> {
  /** Its value in a {@link RadioGroup}: checked when the group's value is this one. */
  value?: V;
  /** Spoken with the state and its place in the group: "Wi-Fi, radio button, selected, 1 of 3". */
  label?: string;
  /** Spoken after the state: a line of help under the label. */
  description?: string;
}

/**
 * An unstyled radio button: a focusable that OK, a click or a tap checks. In a {@link RadioGroup}
 * it is checked when the group's value is its `value`; on its own, through `checked`. It carries the
 * `$pressed` state while checked. Its look comes from its props and children.
 */
export function Radio<V>(props: RadioProps<V>) {
  const group = useRadioGroup<V>();
  const [own, setOwn] = createSignal(untrack(() => !!props.defaultChecked));
  const [index, unregister] = group ? group.register(untrack(() => props.value) as V) : [() => -1, () => {}];
  onCleanup(unregister);
  const checked = () => (group ? group.value() !== undefined && group.value() === props.value : (props.checked ?? own()));
  const disabled = () => !!props.disabled || !!group?.disabled();
  const check = () => {
    if (disabled()) return;
    if (group) return group.select(props.value as V);
    if (untrack(checked)) return;
    if (props.checked === undefined) setOwn(true);
    props.onCheckedChange?.(true);
  };
  const rest = omit(props, "value", "label", "description", "checked", "defaultChecked", "onCheckedChange", "states", "disabled", "onFocusChange");
  return (
    <Focusable
      {...rest}
      disabled={disabled()}
      states={{ ...props.states, $pressed: checked() }}
      label={radioLabel(props.label, {
        checked: checked(),
        index: group ? index() : undefined,
        count: group?.count(),
        description: props.description,
      })}
      onPress={check}
      onFocusChange={(focused) => {
        if (focused && group?.followFocus()) check();
        props.onFocusChange?.(focused);
      }}
    />
  );
}
