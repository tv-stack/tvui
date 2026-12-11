---
title: List
description: A styled list with theme spacing.
group: Component
order: 24
---

The styled `List` is the base [List](/docs/base/list) with the theme's `spacing.md` between items, so rows and columns of styled components line up with the rest of the UI. Everything else, including focus navigation and scrolling, is the base List.

## Import

```tsx
import { List } from "@tvui-kit/component";
```

## Usage

<tv-preview name="component/list/usage"></tv-preview>

```tsx
<List autofocus>
  <Button>Play</Button>
  <Button variant="secondary">Add to list</Button>
  <Button variant="ghost">Trailer</Button>
</List>;
```

A settings column with a custom gap:

<tv-preview name="component/list/settings"></tv-preview>

```tsx
<List orientation="vertical" gap={8} wrap>
  <Switch label="Autoplay" />
  <Switch label="Subtitles" />
</List>;
```

## Props

The same props as the [base List](/docs/base/list) (`orientation`, `selected`, `scroll`, `wrap`, `onSelectedChanged` and every Row and Column prop). The only difference:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `gap` | `number` | `spacing.md` (24) | Space between items. An explicit `gap` wins. |

## Focus and remote keys

- **Horizontal** (default): Left and Right move focus. **Vertical:** Up and Down.
- Disabled items are skipped.
- Keys the list cannot use bubble to the parent, so a vertical List of horizontal Lists gives grid-like navigation.

## Mouse and pointer

As the [base List](/docs/base/list#mouse-and-pointer), with [`usePointer`](/docs/base/pointer) running:

- **Hover** focuses and selects the item under the pointer.
- **Click** presses it.
- **Wheel** steps the focused list as the arrow keys do: down and up are Down and Up; a sideways wheel or trackpad swipe is Right and Left.
- **Disabled** items ignore hover and click, and the wheel passes over them.
- **Turning it off:** the pointer is off until the app calls [`usePointer`](/docs/base/pointer); `usePointer({ enabled: false })` or an `enabled` accessor turns it off app-wide. There is no per-component switch: only a disabled component is out of the pointer's reach.

## Accessibility

The list announces nothing; each item announces itself on focus.

## Theme tokens

`spacing.md`.
