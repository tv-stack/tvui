export interface ToggleStateProps {
  /** Controlled pressed state. When set, the toggle only changes through `onPressedChange`. */
  pressed?: boolean;
  /** Initial state when uncontrolled. */
  defaultPressed?: boolean;
  /** Called with the next state on every press. */
  onPressedChange?: (pressed: boolean) => void;
}

/** Where an uncontrolled toggle keeps its own state: a signal in Solid, a field elsewhere. */
export interface ToggleCell {
  get(): boolean;
  set(value: boolean): void;
}

export interface ToggleState {
  /** The current state: `props.pressed` when controlled, else the toggle's own. */
  pressed(): boolean;
  /** Reports the next state through `onPressedChange`, and keeps it when uncontrolled. */
  toggle(): void;
}

/**
 * Two-state logic shared by every toggle-like control. Controlled when `props.pressed` is set,
 * else held in `cell`, which starts from `defaultPressed`. `props` is read live, so a reactive
 * props object stays reactive.
 */
export function toggleState(props: ToggleStateProps, cell: ToggleCell): ToggleState {
  const pressed = () => props.pressed ?? cell.get();
  return {
    pressed,
    toggle() {
      const next = !pressed();
      if (props.pressed === undefined) cell.set(next);
      props.onPressedChange?.(next);
    },
  };
}
