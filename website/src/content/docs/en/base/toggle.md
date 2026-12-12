---
title: Toggle
description: Pressed or not pressed state, the foundation for switches and checkboxes.
group: Base
order: 12
---

`Toggle` is an unstyled two-state button: Enter flips it between pressed and not pressed. `createToggle` is the same state without any element, for building your own switch or checkbox on top of [Button](/base/button).

## Import

```tsx
import { Toggle, createToggle, type ToggleStateProps } from "@tvui-kit/base";
```

## Usage

Uncontrolled, the toggle keeps its own state:

<tv-preview name="base/toggle/uncontrolled"></tv-preview>

```tsx
<Toggle
  label="Subtitles"
  defaultPressed={false}
  onPressedChange={(on) => player.setSubtitles(on)}
  width={80}
  height={40}
  style={{ color: "#262626ff", $pressed: { color: "#3b82f6ff" } }}
/>;
```

Controlled, the owner holds the state:

<tv-preview name="base/toggle/controlled"></tv-preview>

```tsx
const [hdr, setHdr] = createSignal(true);

<Toggle
  label="HDR"
  pressed={hdr()}
  onPressedChange={setHdr}
  width={80}
  height={40}
/>;
```

Your own control on `createToggle`:

<tv-preview name="base/toggle/custom"></tv-preview>

```tsx
function Star(props: ToggleStateProps & { label: string }) {
  const [on, toggle] = createToggle(props);
  return (
    <Button
      label={`${props.label}, ${on() ? "favourite" : "not favourite"}`}
      onPress={toggle}
      width={48}
      height={48}
    >
      <Box width={48} height={48} color={on() ? "#facc15ff" : "#404040ff"} />
    </Button>
  );
}
```

## Props

`Toggle` accepts every [Button](/base/button) prop except `onPress`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `pressed` | `boolean` | | Controlled state. When set, the toggle changes only when you update it from `onPressedChange`. |
| `defaultPressed` | `boolean` | `false` | Initial state when uncontrolled. |
| `onPressedChange` | `(pressed: boolean) => void` | | Called with the next state on every press. |
| `label` | `string` | | Announced together with the state. |
| `disabled` | `boolean` | `false` | As on Button: ignores Enter, hover and click, and is skipped by navigation. |

### `createToggle(props)`

Takes `ToggleStateProps` (`pressed`, `defaultPressed`, `onPressedChange`) and returns `[pressed, toggle]`: an accessor for the current state and a function that flips it. Call it inside a component. The logic itself is `toggleState` in `@tvui-kit/core`, which has no Solid in it, for adapters that build views without Solid.

## States

| State | When |
| --- | --- |
| `$pressed` | The toggle is pressed. |
| `$disabled` | `disabled` is true. |
| `$focus` | The toggle has focus. |

## Focus and remote keys

- **Enter** flips the state and calls `onPressedChange`.
- Arrow keys move focus only inside a [List](/base/list).
- A disabled toggle is skipped by navigation.

## Mouse and pointer

With [`usePointer`](/base/pointer) running:

- **Hover** gives the toggle `$hover`; the focus stays where it is. A click focuses and flips it.
- **Click** flips it and calls `onPressedChange`, the same path as Enter.
- **Disabled:** a disabled toggle ignores hover and click.
- **Turning it off:** the pointer is off until the app calls [`usePointer`](/base/pointer); `usePointer({ enabled: false })` or an `enabled` accessor turns it off app-wide. There is no per-component switch: only a disabled component is out of the pointer's reach.

## Accessibility

On focus the announcer speaks the label and the state: `"Subtitles, off"` or `"Subtitles, on"`. Without a `label` nothing is announced.

## Adapters

Works on every adapter: it is a [Button](/base/button) with the `$pressed` state, and needs nothing more from the adapter.

## Theme tokens

None.
