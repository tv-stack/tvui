---
title: Rating
description: "A styled rating: a row of items to rate a film, an episode or an app."
group: Component
order: 28
---

`Rating` is a row of items filled up to a value: the viewer rates a film or an episode, or the app shows an average score. Items are sized from the theme's type scale and filled in `colors.primary` (or a color of your own) on `colors.muted`. Values can go by halves, the number of items is up to you, and `readOnly` shows a value without taking focus. It is built on the base [Rating](/base/rating).

On a TV the rating is one focus stop: Left and Right change it, a digit key on the remote sets it at once, and Up and Down move focus on.

The default item is a solid star [Icon](/components/icon): `star` for a full or an empty item, `starHalf` over it for a half. Icons are images, so on `@tvui-kit/adapter-solidtv` the app enables the opt-in `image` module (see [Adapters](#adapters)); without images the items fall back to round pips drawn from boxes. Pass `item` to draw an image or any shape, or `RatingPip` for the pips.

## Import

```tsx
import { Rating } from "@tvui-kit/component";
```

## Usage

<tv-preview name="component/rating/usage"></tv-preview>

```tsx
<Rating label="Rate this film" defaultValue={3} />;
```

### Controlled

<tv-preview name="component/rating/controlled"></tv-preview>

```tsx
const [stars, setStars] = createSignal(0);

<Box direction="column" gap={24}>
  <Rating label="Your rating" value={stars()} onValueChange={setStars} />
  <Text>{stars() ? `You gave it ${stars()} of 5` : "Not rated yet"}</Text>
</Box>;
```

### Sizes

`size` takes the item size from the theme's `sm`, `md` and `lg` line heights, or a number of pixels:

<tv-preview name="component/rating/sizes"></tv-preview>

```tsx
<List orientation="vertical" gap={32}>
  <Rating size="sm" label="Small" defaultValue={3} />
  <Rating size="md" label="Medium" defaultValue={3} />
  <Rating size="lg" label="Large" defaultValue={3} />
</List>;
```

### Color

<tv-preview name="component/rating/color"></tv-preview>

```tsx
<List orientation="vertical" gap={32}>
  <Rating label="Gold" color="#facc15ff" defaultValue={4} />
  <Rating label="Green" color="#22c55eff" defaultValue={2} />
</List>;
```

### Half values

`half` lets the value go by halves: Left and Right step by a half, and a pointer picks the half of the item it is on:

<tv-preview name="component/rating/half"></tv-preview>

```tsx
<Rating half label="Critics" defaultValue={3.5} />;
```

### Number of items

`count` sets the number of items (default 5); `unit` is what they are called when the value is announced. A digit key sets the value up to 9:

<tv-preview name="component/rating/count"></tv-preview>

```tsx
<Rating count={10} unit="points" label="Score" defaultValue={7} size="sm" />;
```

### Read-only

`readOnly` draws the value only: no focus stop, no pointer. Use it for an average next to its number of reviews:

<tv-preview name="component/rating/readOnly"></tv-preview>

```tsx
<Box direction="row" align="center" gap={24}>
  <Rating readOnly half defaultValue={4.5} size="sm" color="#facc15ff" />
  <Text>4.5 · 1,204 reviews</Text>
</Box>;
```

### Clearing and disabled

By default a press on the current value clears it to 0, so the viewer can undo a rating, as do **Home** and the **0** key. `clearable={false}` keeps a press on the current value as it is. A disabled rating is dimmed and skipped:

<tv-preview name="component/rating/states"></tv-preview>

```tsx
<List orientation="vertical" gap={32}>
  <Rating label="Can clear" defaultValue={3} />
  <Rating label="Cannot clear" clearable={false} defaultValue={3} />
  <Rating label="Disabled" disabled defaultValue={2} />
</List>;
```

### Your own items

`item` draws each item. It gets the item's `index`, how full it is (`fill`: 0, 0.5 or 1), its `size`, the two colors, and `preview` while a pointer shows a value before it is set:

<tv-preview name="component/rating/item"></tv-preview>

```tsx
<Rating
  label="Spice level"
  unit="chillies"
  count={4}
  defaultValue={2}
  item={(p) => (
    <Box
      width={p.size}
      height={p.size}
      direction="row"
      justify="center"
      align="end"
    >
      <Box
        width={p.size / 2}
        height={p.size}
        radius={p.size / 4}
        color={p.fill ? "#ef4444ff" : theme.colors.muted}
        alpha={p.preview ? 0.6 : 1}
      />
    </Box>
  )}
/>;
```

## Props

Every [base Rating](/base/rating) prop except `size`, `spacing`, `emptyColor`, `inset` and `style`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | | Announced with the value. |
| `value` | `number` | | Controlled value, from 0 (not rated) to `count`. |
| `defaultValue` | `number` | `0` | Initial value when uncontrolled. |
| `onValueChange` | `(value: number) => void` | | Called with the new value. |
| `count` | `number` | `5` | The number of items. |
| `half` | `boolean` | `false` | Values by halves. |
| `clearable` | `boolean` | `true` | A press on the current value clears it. |
| `readOnly` | `boolean` | `false` | Shows the value only: no focus, no pointer. |
| `disabled` | `boolean` | `false` | 40% opacity, skipped by navigation and the pointer. |
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` | Item size: a line height from the theme, or pixels. Items are a quarter of it apart. |
| `color` | `Color` | `colors.primary` | A full item's color. |
| `unit` | `string` | `"stars"` | What the items are called when announced. |
| `item` | `(props: RatingItemProps) => Element` | `RatingStar` | Draws an item. |

## States

| State | Look |
| --- | --- |
| idle | Items `colors.muted`, filled ones `color` (default `colors.primary`); a half draws `starHalf` in `color` over a `colors.muted` star. |
| preview | While a pointer hovers or drags, the items show the value under it at 60% opacity. |
| `$focus` | The row gets a `colors.surface` background and a `focus.ringWidth` ring in `colors.ring`. |
| `$disabled` | 40% opacity. |

## Focus and remote keys

| Key | Action |
| --- | --- |
| **Right** / **Left** | One item (or a half) more or less, from 0 to `count`. Taken at the ends too. |
| **0**–**9** | Sets that value, up to `count`; **0** clears it. |
| **Home** / **End** | Clears it / fills every item. |
| **Up** / **Down** | Not consumed: they move focus. |
| **Enter** / OK, **Back** | Not consumed. |

While the pointer is in use under an adapter that hides the focus look (`focusVisible` under `@tvui-kit/adapter-solidtv`), the focused look of the stars is not drawn either. The focus stays where it is, and the next key draws it again (see [Host components](/base/host#the-focus-look-under-the-pointer)).

## Mouse and pointer

With [`usePointer`](/base/pointer) running:

- **Hover** marks the rating and previews the value under the pointer (with the adapter's `hover`); leaving restores the value. The focus stays where it is.
- **Click** sets the value under the pointer; a click on the current value clears it (unless `clearable={false}`).
- **Drag** across the items previews as it goes; the release sets the value.
- **Disabled** and **read-only** ratings ignore the pointer.

## Touch

- **Tap** sets the value under the finger; **drag** across the items and lift to set the value under it. The page does not scroll while the finger is on the rating.

## Accessibility

On focus the announcer reads `"Rate this film, 3 of 5 stars"`, or `"Your rating, not rated, 5 stars"`. Each key change speaks the new value (`"4 of 5"`, `"not rated"`), interrupting. A read-only rating takes no focus and is not announced: put its value in the text beside it.

## Adapters

Works on every adapter: it is built from [host components](/base/host). The default stars are icons, drawn by the adapter's `Image`; on `@tvui-kit/adapter-solidtv` enable the opt-in `image` module:

```tsx
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { image } from "@tvui-kit/adapter-solidtv/image";

createRendererWith([image]).render(() => <App />);
```

Without images the items are round pips drawn from boxes (through @solidtv/solid's default shaders, `registerDefaultShaders`), so the rating still shows its value. Only the `star` and `starHalf` icons are bundled, not the whole set. Hover previews need `Focusable`'s `onHover`, which `@tvui-kit/adapter-solidtv` adds with its opt-in `hover` module; without it, the pointer still sets the value.

## Theme tokens

`colors.primary`, `muted`, `surface`, `ring`; `typography.sm`, `md`, `lg` (`lineHeight`, by `size`); `spacing.xs` (room for the ring); `radius.md`; `focus.ringWidth`.
