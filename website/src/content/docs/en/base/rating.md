---
title: Rating
description: "An unstyled rating: a row of items set with the remote, the pointer or touch."
group: Base
order: 18
---

`Rating` is an unstyled rating: a row of items (stars) filled up to a value, by whole items or by halves. It is one focus stop: Left and Right change the value, a digit key sets it, and Up and Down move focus on. The pointer previews the value it is over and a click or a tap sets it. `readOnly` draws the value only. The items are solid [Icon](/base/icon) stars by default: `star` in `emptyColor` with `star` (or `starHalf` for a half) in `color` on top. `RatingPip` draws round pips instead, and `item` draws your own.

## Import

```tsx
import {
  Rating,
  RatingPip,
  RatingStar,
  type RatingItemProps,
} from "@tvui-kit/base";
```

## Usage

`inset` keeps room around the items for a focus ring drawn by `style`:

<tv-preview name="base/rating/usage"></tv-preview>

```tsx
const [value, setValue] = createSignal(3);

<Rating
  label="Your rating"
  value={value()}
  onValueChange={setValue}
  inset={12}
  style={{
    border: { width: 0, color: "#3b82f6ff" },
    radius: 12,
    $focus: { border: { width: 4, color: "#3b82f6ff" } },
  }}
/>;
```

### Half values

<tv-preview name="base/rating/half"></tv-preview>

```tsx
<Rating half label="Rating" defaultValue={2.5} size={56} inset={12} />;
```

### Pips

`RatingPip` draws round pips from boxes, with no image:

<tv-preview name="base/rating/pips"></tv-preview>

```tsx
<Rating label="Rating" defaultValue={3} inset={12} item={RatingPip} />;
```

### Your own items

<tv-preview name="base/rating/item"></tv-preview>

```tsx
<Rating
  label="Signal"
  unit="bars"
  count={4}
  defaultValue={3}
  spacing={6}
  inset={12}
  item={(p) => (
    <Box width={p.size} height={p.size} direction="row" align="end">
      <Box
        width={p.size}
        height={(p.size * (p.index + 1)) / 4}
        radius={4}
        color={p.fill ? "#22c55eff" : "#404040ff"}
        alpha={p.preview ? 0.6 : 1}
      />
    </Box>
  )}
/>;
```

### Read-only

<tv-preview name="base/rating/readOnly"></tv-preview>

```tsx
<Rating readOnly defaultValue={4} size={32} />;
```

## Props

Every [Focusable](/base/host#focusable) prop except `children`, `onPress`, `onKeyDown`, `onHover` and the pointer handlers, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | | Controlled value, from 0 to `count`, snapped to whole items (or halves). |
| `defaultValue` | `number` | `0` | Initial value when uncontrolled. |
| `onValueChange` | `(value: number) => void` | | A key, a click or a tap, a drag across the items. |
| `count` | `number` | `5` | The number of items. |
| `half` | `boolean` | `false` | Values by halves. |
| `clearable` | `boolean` | `true` | A press on the current value clears it to 0. |
| `readOnly` | `boolean` | `false` | A plain row: no focus, no pointer. Read once. |
| `disabled` | `boolean` | `false` | No focus, no keys, no pointer. |
| `label` | `string` | | Announced with the value. |
| `unit` | `string` | `"stars"` | What the items are called when announced. |
| `size` | `number` | `40` | An item's size. |
| `spacing` | `number` | `8` | Space between items. |
| `inset` | `number` | `0` | Space around the items, inside the focusable. |
| `color`, `emptyColor` | `Color` | `#facc15ff`, `#404040ff` | A full item, an empty one. |
| `item` | `(props: RatingItemProps) => Element` | `RatingStar` | Draws an item: gets `index`, `fill` (0, 0.5 or 1), `size`, `preview`, `focused`, `color`, `emptyColor`. |

The value logic is in `@tvui-kit/core`: `snapRating`, `stepRating`, `ratingAt` (the value at a point across the row), `pressRating` (a press on the current value clears it), `ratingFill` and `ratingLabel`. It has no Solid in it.

## States

| State | When |
| --- | --- |
| `$focus` | The rating has focus. |
| `$disabled` | `disabled` is true. |

A pointer's preview is passed to `item` as `preview`.

## Focus and remote keys

- **Right** / **Left**: one item (or a half) more or less. Taken at the ends too, so a held key stays on the rating.
- **0**–**9**: that value, up to `count`.
- **Home** / **End**: 0 / `count`.
- **Up**, **Down**, **Enter** and **Back** are not consumed.

While the pointer is in use under an adapter that hides the focus look (`focusVisible` under `@tvui-kit/adapter-solidtv`), the `focused` that each item gets is not drawn either. The focus stays where it is, and the next key draws it again (see [Host components](/base/host#the-focus-look-under-the-pointer)).

## Mouse and pointer

With [`usePointer`](/base/pointer) running, hover marks the rating and previews the value under the pointer (with the adapter's `hover`) (counting the gap after an item with it). A press takes the pointer: moves preview, and the release sets the value, or clears it when it is the current one and `clearable`. A touch drag does not scroll the page; a canceled press sets nothing.

## Accessibility

On focus the announcer reads `"<label>, 3 of 5 stars"` or `"<label>, not rated, 5 stars"`; a key change speaks `"4 of 5"` or `"not rated"`, interrupting.

## Adapters

Needs `Focusable`'s `onKeyDown` and pointer handlers; the preview under a hovering pointer needs `onHover` as well, optional in an adapter (`@tvui-kit/adapter-solidtv` adds it with its `hover` module).

The default stars are [Icon](/base/icon)s, and an Icon is an image: it needs the adapter's `Image`. On `@tvui-kit/adapter-solidtv` that is the opt-in `image` module:

```tsx
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { image } from "@tvui-kit/adapter-solidtv/image";

createRendererWith([image]).render(() => <App />);
```

Without it (or on an adapter with no `Image`), `RatingStar` draws a `RatingPip`, so the rating still shows its value. Only the `star` and `starHalf` icons are bundled, not the whole set.

## Theme tokens

None.
