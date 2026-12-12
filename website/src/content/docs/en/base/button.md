---
title: Button
description: An unstyled, focusable control activated with Enter.
group: Base
order: 11
---

`Button` is the behavior of a button with none of the look. It is a [Focusable](/base/host#focusable) that calls `onPress` when it has focus and the remote's Enter key is pressed or when it is clicked with a pointer, drops out of focus and pointer navigation when disabled, and tells the announcer its label. Size, color and focus styling are whatever props you pass.

## Import

```tsx
import { Button } from "@tvui-kit/base";
```

## Usage

<tv-preview name="base/button/usage"></tv-preview>

```tsx
<Button
  label="Play"
  onPress={() => player.play()}
  width={240}
  height={64}
  direction="row"
  justify="center"
  align="center"
  style={{
    color: "#262626ff",
    alpha: 1,
    $focus: { color: "#3b82f6ff" },
    $disabled: { alpha: 0.4 },
  }}
>
  <Text fontSize={30} color="#fafafaff">
    Play
  </Text>
</Button>;
```

## Props

`Button` accepts every [Box](/base/host#box) prop (position, size, layout, color, `style`, `states`, `transition`, `ref`), plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onPress` | `() => void` | | Called when the button has focus and Enter is pressed, and when it is clicked (see [Mouse and pointer](#mouse-and-pointer)). It runs outside any reactive owner, so it can set signals. |
| `disabled` | `boolean` | `false` | Ignores Enter, hover and click, is passed over by [List](/base/list) navigation and the pointer, and sets the `$disabled` state. |
| `label` | `string` | | Sent to the announcer when the button gets focus. |
| `autofocus` | `boolean` | `false` | Takes focus when it mounts. |
| `onFocusChange` | `(focused: boolean) => void` | | Called with `true` when the button receives focus and `false` when it loses it. |

With `@tvui-kit/adapter-solidtv`, @solidtv/solid's own handlers also pass through (not portable): an `onEnter` you pass runs first and consumes Enter when it returns `true`; an `onMouseClick` runs before the press.

## States

| State | When |
| --- | --- |
| `$focus` | The button has focus (set by the adapter's focus engine). |
| `$disabled` | `disabled` is true. |

Style a state with a `$`-key in `style`, for example `style={{ border: { width: 0, color: ring }, $focus: { border: { width: 4, color: ring } } }}`. Give every key a state sets a base value in the same `style` (here `border` with width 0): leaving the state restores the key from there, and a key without one keeps the state's value.

## Focus and remote keys

- **Enter** calls `onPress` and is consumed, so it does not bubble to parents. While disabled, Enter does nothing but is still consumed.
- **Arrow keys** are not handled by the button: put buttons in a [List](/base/list) to move between them.
- A disabled button is passed over by list navigation.

## Mouse and pointer

With [`usePointer`](/base/pointer) running (an LG Magic Remote, a mouse, touch):

- **Hover** gives the button `$hover` (under a theme, the theme's hover look) and leaves the focus where it is; nothing is announced.
- **Click** focuses the button (it gets `$focus` and announces its label, as when the remote moves there) and calls `onPress`, the same path as Enter.
- **Disabled:** the pointer does not hit a disabled button. Hovering it shows nothing; clicking it does nothing.
- **Turning it off:** the pointer is off until the app calls [`usePointer`](/base/pointer); `usePointer({ enabled: false })` or an `enabled` accessor turns it off app-wide. There is no per-component switch: only a disabled component is out of the pointer's reach.

## Accessibility

When the button receives focus the announcer speaks `label`. Without a `label` nothing is announced for it, so always set one when the button shows only an icon.

## Adapters

Works on every adapter. Under `@tvui-kit/adapter-solidtv` the button is a `<view>`: `disabled` sets @solidtv/solid's `skipFocus`, `label` its `announce`, and `onPress` runs from `onEnter` and `onMouseClick`.

## Theme tokens

None. `Button` reads no theme; the styled [Button](/components/button) in `@tvui-kit/component` does.
