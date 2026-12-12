---
title: Radio
description: "One choice out of a group: unstyled radio buttons and their group state."
group: Base
order: 16
---

`RadioGroup` and `Radio` are unstyled radio buttons: a group holds one value, and each radio is a focusable that **OK**, a click or a tap checks when its `value` is chosen. The group is a focus group (a [List](/base/list)), so the D-pad moves between its radios and focus enters on the checked one. `createRadioGroup` and `useRadioGroup` are the same state without an element, for radios of your own look.

## Import

```tsx
import {
  Radio,
  RadioGroup,
  createRadioGroup,
  useRadioGroup,
  type RadioProps,
} from "@tvui-kit/base";
```

## Usage

The look comes from the props you pass. A radio carries the `$pressed` state while it is checked:

<tv-preview name="base/radio/usage"></tv-preview>

```tsx
const choice = {
  color: "#262626ff",
  radius: 12,
  border: { width: 0, color: "#3b82f6ff" },
  $focus: { border: { width: 4, color: "#3b82f6ff" } },
  $pressed: { color: "#3b82f6ff" },
};

<RadioGroup defaultValue="auto" gap={16}>
  <Radio value="auto" label="Auto" width={240} height={64} style={choice}>
    <Text>Auto</Text>
  </Radio>
  <Radio value="hd" label="1080p" width={240} height={64} style={choice}>
    <Text>1080p</Text>
  </Radio>
  <Radio value="sd" label="720p" width={240} height={64} style={choice}>
    <Text>720p</Text>
  </Radio>
</RadioGroup>;
```

### Controlled

<tv-preview name="base/radio/controlled"></tv-preview>

```tsx
const [side, setSide] = createSignal("left");

<RadioGroup
  orientation="horizontal"
  value={side()}
  onValueChange={setSide}
  gap={16}
>
  {["left", "center", "right"].map((s) => (
    <Radio value={s} label={s} width={200} height={64} style={choice}>
      <Text>{s}</Text>
    </Radio>
  ))}
</RadioGroup>;
```

### Your own radio

`useRadioGroup()` gives a radio the group's state, to draw its own mark from:

<tv-preview name="base/radio/custom"></tv-preview>

```tsx
function Dot(props: RadioProps<string> & { text: string }) {
  const group = useRadioGroup<string>();
  const on = () => group?.value() === props.value;
  return (
    <Radio {...props} height={56} gap={16} style={look}>
      <Box
        width={32}
        height={32}
        radius={16}
        border={{ width: 3, color: on() ? "#3b82f6ff" : "#737373ff" }}
      >
        <Box
          x={8}
          y={8}
          width={16}
          height={16}
          radius={8}
          color="#3b82f6ff"
          alpha={on() ? 1 : 0}
        />
      </Box>
      <Text>{props.text}</Text>
    </Radio>
  );
}

<RadioGroup defaultValue="cc" gap={8}>
  <Dot value="off" label="Off" text="Off" />
  <Dot value="cc" label="English (CC)" text="English (CC)" />
  <Dot value="vi" label="Vietnamese" text="Vietnamese" />
</RadioGroup>;
```

### A radio on its own

Outside a group, a radio keeps its own state through `checked`, `defaultChecked` and `onCheckedChange`. A press checks it; nothing unchecks it but its owner:

<tv-preview name="base/radio/alone"></tv-preview>

```tsx
const [agreed, setAgreed] = createSignal(false);

<Radio
  label="I accept the terms"
  checked={agreed()}
  onCheckedChange={setAgreed}
  width={420}
  height={64}
  style={choice}
>
  <Text>{agreed() ? "Accepted" : "Accept the terms"}</Text>
</Radio>;
```

## Props

### RadioGroup

Every [List](/base/list) prop except `selected` and `onSelectedChange`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `V \| null` | | Controlled value. `null` checks none. |
| `defaultValue` | `V \| null` | | Initial value when uncontrolled. |
| `onValueChange` | `(value: V) => void` | | Called with the value of the radio checked by OK, a click or a tap (or by focus, with `followFocus`). |
| `disabled` | `boolean` | `false` | Disables every radio of the group. |
| `followFocus` | `boolean` | `false` | Checks the radio that gets focus. On a TV the default is better: the arrows only move focus. |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | As on List. |

### Radio

Every [Focusable](/base/host#focusable) prop except `onPress`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `V` | | Its value in the group. |
| `label` | `string` | | Announced with the state and its place in the group. |
| `description` | `string` | | Announced after the state. |
| `checked` | `boolean` | | On its own: controlled state. |
| `defaultChecked` | `boolean` | `false` | On its own: initial state. |
| `onCheckedChange` | `(checked: boolean) => void` | | On its own: called with `true` when a press checks it. |
| `disabled` | `boolean` | `false` | Ignores OK and the pointer, skipped by navigation; the group's `disabled` counts too. |

### `createRadioGroup(props)` and `useRadioGroup()`

`createRadioGroup` takes the group's state props and returns the context a `RadioGroup` provides: `value()`, `select(value)`, `disabled()`, `followFocus()`, `count()`, `checkedIndex()` and `register(value)`, which a radio calls to count itself in (it returns its index accessor and a function that takes it out). `useRadioGroup()` returns the nearest group's context, or `null` outside one. The announcement is `radioLabel(label, state)` from `@tvui-kit/core`, which has no Solid in it.

## States

| State | When |
| --- | --- |
| `$pressed` | The radio is checked. |
| `$focus` | The radio has focus. |
| `$disabled` | The radio, or its group, is disabled. |

## Focus and remote keys

- **Arrows** along the group's orientation move between its radios, skipping disabled ones; past the ends focus leaves the group (with `wrap`, it goes round).
- **Enter** / OK checks the focused radio. Pressing the checked radio again changes nothing.
- Focus entering the group lands on the checked radio: the group's List is told its index.
- **Back** is not consumed.

## Mouse and pointer

With [`usePointer`](/base/pointer) running, hovering a radio marks it and a click or a tap focuses and checks it, the same path as OK; the wheel moves focus through the group. A disabled radio ignores the pointer.

## Accessibility

On focus the announcer reads `"<label>, radio button, selected"` or `"not selected"`, then the place in the group (`"2 of 3"`), `"disabled"` and the `description`. A radio counts its place among its group's radios in the order they mount. Without a `label` nothing is announced.

## Adapters

Works on every adapter: the group is the adapter's List and each radio its Focusable. The group sets its List's `selected` when the checked radio changes, which every adapter takes as the child focus enters on.

## Theme tokens

None.
