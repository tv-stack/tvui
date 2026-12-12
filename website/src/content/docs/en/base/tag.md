---
title: Tag
description: An unstyled short label for content, or a chip the user selects, presses or removes.
group: Base
order: 44
---

`Tag` is a short label: a genre, `4K`, `Live` on a poster. It is a plain box until it does something; then it takes focus as a control. With the [toggle props](/base/toggle) it is a filter chip that is selected or not (the `$pressed` state); with `onPress`, a tag that opens its category; with `onRemove`, a chip the user removes, such as a chosen recipient.

## Import

```tsx
import { Tag } from "@tvui-kit/base";
```

## Usage

<tv-preview name="base/tag/usage"></tv-preview>

```tsx
const chip = {
  height: 56,
  padding: [0, 24],
  radius: 28,
  color: "#262626ff",
  direction: "row",
  align: "center",
  border: { width: 0, color: "#3b82f6ff" },
  $pressed: { color: "#fafafaff" },
  $focus: { border: { width: 4, color: "#3b82f6ff" } },
} as const;

const [on, setOn] = createSignal<string[]>([]);

<Box direction="column" gap={32}>
  <Box direction="row" gap={16}>
    <Tag style={{ ...chip, radius: 8 }}>
      <Text>4K</Text>
    </Tag>
    <Tag style={{ ...chip, radius: 8, color: "#dc2626ff" }}>
      <Text>Live</Text>
    </Tag>
  </Box>
  <List autofocus gap={16}>
    <For each={["Drama", "Comedy", "Kids"]}>
      {(g) => (
        <Tag
          label={g}
          style={chip}
          pressed={on().includes(g)}
          onPressedChange={(p) =>
            setOn((l) => (p ? [...l, g] : l.filter((x) => x !== g)))
          }
        >
          <Text color={on().includes(g) ? "#171717ff" : "#fafafaff"}>{g}</Text>
        </Tag>
      )}
    </For>
  </List>
</Box>;
```

The first two tags only label; the three in the list are filters.

### Removable

<tv-preview name="base/tag/removable"></tv-preview>

```tsx
const [names, setNames] = createSignal(["Ada", "Grace", "Alan"]);

<List autofocus gap={16}>
  <For each={names()}>
    {(n) => (
      <Tag
        label={n}
        style={chip}
        onRemove={() => setNames((l) => l.filter((x) => x !== n))}
      >
        <Text>{`${n}  ×`}</Text>
      </Tag>
    )}
  </For>
</List>;
```

When a removed tag had focus, the [List](/base/list) moves it to a neighbor.

## Props

Every [Focusable](/base/host#focusable) prop except `children` and `onPress`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `Element` | | The content: its text, an icon. |
| `pressed` | `boolean` | | Selected, controlled. |
| `defaultPressed` | `boolean` | `false` | Selected at first, uncontrolled. |
| `onPressedChange` | `(pressed: boolean) => void` | | Called when the user selects or deselects it. |
| `onPress` | `() => void` | | Called on OK or a click. |
| `onRemove` | `() => void` | | Called to remove it. |
| `interactive` | `boolean` | when it does something | Makes it a control that takes focus. Read once. |
| `label` | `string` | | What the screen reader says. |

## States

| State | When |
| --- | --- |
| `$focus` | It has focus (only a control). |
| `$pressed` | It is selected. |
| `$disabled` | `disabled` is set: it keeps its place in focus order but does nothing. |

## Focus and remote keys

| Key | Action |
| --- | --- |
| Arrows | Move focus to the next control. |
| OK (Enter) | Selects or deselects a filter; calls `onPress`; removes a tag that only has `onRemove`. |
| Delete, Backspace | Calls `onRemove`. |

## Mouse and pointer

A click does what OK does. Hover moves focus to it under an adapter that reports hovering.

## Accessibility

A tag that is a control is read by its `label` with its state: `"Drama, selected"`, `"Drama, not selected"`; a removable one as `"Ada, removable"`. A tag that is not a control is not announced: put it in the label of what it marks.

## Adapters

Built from `Focusable` and boxes: it works under every adapter.

## Theme tokens

None. The styled [Tag](/components/tag) reads the theme.
