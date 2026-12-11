---
title: List
description: Focus navigation across a row or column of items, including virtual lists.
group: Base
order: 13
---

`List` moves focus between its children with the remote. It is @solidtv/solid's `Row` or `Column`, picked by `orientation`, so it brings their selection, scrolling and wrapping. For long or endless lists, `VirtualRow` and `VirtualColumn` are re-exported from @solidtv/solid: they render only the items near the selection.

## Import

```tsx
import { List, VirtualRow, VirtualColumn } from "@tvui-kit/base";
```

## Usage

<tv-preview name="base/list/usage"></tv-preview>

```tsx
<List gap={24} scroll="auto" autofocus>
  <Button label="Home" width={200} height={64} />
  <Button label="Movies" width={200} height={64} />
  <Button label="Series" width={200} height={64} />
</List>

<List orientation="vertical" selected={1} wrap>
  <Button label="Profile" width={400} height={64} />
  <Button label="Settings" width={400} height={64} />
</List>
```

A virtual row over a large catalogue:

<tv-preview name="base/list/virtual"></tv-preview>

```tsx
<VirtualRow
  each={movies()}
  displaySize={6}
  bufferSize={2}
  gap={24}
  onEndReached={loadMore}
>
  {(movie) => <Button label={movie().title} width={240} height={360} />}
</VirtualRow>;
```

## Props

`List` accepts every prop of @solidtv/solid's `Row` and `Column`, plus `orientation`. The most used:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | `horizontal` is a Row (Left and Right move focus); `vertical` is a Column (Up and Down). Read once when the list is created. |
| `selected` | `number` | `0` | Index of the child that is selected first. |
| `scroll` | `"auto" \| "edge" \| "always" \| "center" \| "none"` | | When the list shifts its items to keep the selection on screen. |
| `scrollIndex` | `number` | | With `auto` scrolling, the index at which scrolling starts. |
| `wrap` | `boolean` | | Moving past the last item returns to the first. |
| `plinko` | `boolean` | | Moving into the next list selects the item at the same index as in the previous one. |
| `onSelectedChanged` | `(selectedIndex, list, active, lastSelectedIndex) => void` | | Called when the selection changes. |
| `gap` | `number` | `30` | Space between items, from @solidtv/solid's default. |

`VirtualRow` and `VirtualColumn` take `each`, `displaySize`, `bufferSize`, `wrap`, `scrollIndex`, `onEndReached`, `onEndReachedThreshold` and a child function `(item, index) => Element`, as documented by @solidtv/solid.

## Focus and remote keys

- **Horizontal:** Left and Right move focus to the previous and next child. **Vertical:** Up and Down.
- Children with `skipFocus` (for example a disabled [Button](/docs/base/button)) are passed over.
- A key the list cannot use (Left on the first item without `wrap`, or Up in a horizontal list) bubbles to the parent, so nested lists navigate naturally.
- `onLeft`, `onRight`, `onUp` and `onDown` you pass run before the list's own navigation; return `true` from one to stop the list from moving.

## Mouse and pointer

With [`usePointer`](/docs/base/pointer) running:

- **Hover** over an item focuses it and makes it the list's `selected` item, so `onSelectedChanged` and scrolling follow the pointer as they follow the remote.
- **Click** presses the item under the pointer (a [Button](/docs/base/button) calls `onPress`).
- **Wheel** steps the focused list as the arrow keys do: wheel down and up are Down and Up, a sideways wheel or trackpad swipe is Right and Left. A vertical wheel over a horizontal list moves the list around it, as Up and Down would. `VirtualRow` and `VirtualColumn` step and load items the same way.
- **Disabled** items (`skipFocus`) ignore hover and click, and the wheel passes over them as the keys do.
- **Turning it off:** the pointer is off until the app calls [`usePointer`](/docs/base/pointer); `usePointer({ enabled: false })` or an `enabled` accessor turns it off app-wide. There is no per-component switch: only a disabled component is out of the pointer's reach.

## Accessibility

The list announces nothing itself; each child announces its own label when it takes focus.

## Theme tokens

None. The styled [List](/docs/component/list) sets the gap from the theme.
