---
title: Button
description: An unstyled, focusable control activated with Enter.
group: Base
order: 11
---

`Button` is the behavior of a button with none of the look. It is a `View` that calls `onPress` when it has focus and the remote's Enter key is pressed, drops out of focus navigation when disabled, and tells the announcer its label. Size, color and focus styling are whatever props you pass.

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

`Button` accepts every `NodeProps` prop of a @solidtv/solid `View` (position, size, color, `style`, `autofocus`, key handlers and so on), plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onPress` | `() => void` | | Called when the button has focus and Enter is pressed. |
| `disabled` | `boolean` | `false` | Ignores Enter, sets `skipFocus` so Row and Column navigation skip it, and sets the `$disabled` state. |
| `label` | `string` | | Sent to the announcer when the button gets focus. |

`Button` owns `onEnter`: an `onEnter` you pass is replaced. Use `onPress` instead.

## States

| State | When |
| --- | --- |
| `$focus` | The button has focus (set by @solidtv/solid). |
| `$disabled` | `disabled` is true. |

Style a state with a `$`-key in `style`, for example `style={{ scale: 1, $focus: { scale: 1.1 } }}`. Give every key a state sets a base value in the same `style` (here `scale: 1`): leaving the state restores the key from there, and a key without one keeps the state's value.

## Focus and remote keys

- **Enter** calls `onPress` and is consumed, so it does not bubble to parents. While disabled, Enter does nothing but is still consumed.
- **Arrow keys** are not handled by the button: put buttons in a [List](/docs/base/list) (a Row or Column) to move between them.
- A disabled button gets `skipFocus`, so Row, Column and Grid navigation pass over it.

## Accessibility

When the button receives focus the announcer speaks `label`. Without a `label` nothing is announced for it, so always set one when the button shows only an icon.

## Theme tokens

None. `Button` reads no theme; the styled [Button](/docs/component/button) in `@tvui-kit/component` does.
