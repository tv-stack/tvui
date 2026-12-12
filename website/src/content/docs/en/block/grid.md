---
title: CardGrid
description: Cards in rows, with two-dimensional navigation.
group: Block
order: 44
---

`CardGrid` lays cards out in rows of `columns` for a category or browse screen, or search results. The arrows move in two dimensions: Up and Down keep the column (or land on the last card of a shorter row), and the grid scrolls to keep the focused row in view.

## Import

```tsx
import { CardGrid } from "@tvui-kit/block/grid";
```

## Usage

<tv-preview name="block/grid/usage"></tv-preview>

```tsx
<CardGrid
  autofocus
  title="Dramas"
  items={dramas}
  columns={6}
  cardWidth={200}
  height={840}
  onSelect={(item) => navigate(`/title/${item.id}`)}
/>;
```

With `fallback`, an empty grid shows something else:

```tsx
<CardGrid items={results} fallback={<EmptyState title="Nothing here yet" />} />;
```

### A grid page that scrolls as one

On a screen that is a top bar and a grid (all the movies, all the series), put the grid's rows straight into the screen's vertical `List` with `flat`. The whole screen then scrolls row by row as one page: the bar and the heading scroll away with the grid, and the page's scroll bar, the wheel and the keys move that one list, with no scroller inside it.

```tsx
<List orientation="vertical" gap={16} scroll="edge">
  <TopNav items={sections} />
  <CardGrid
    flat
    x={64}
    autofocus
    title="All movies"
    items={movies}
    columns={7}
    rowGap={24}
  />
</List>;
```

## Props

`CardGrid` takes the [List](/components/list) props except `children`, `orientation`, `selected` and `onSelectedChange` (`autofocus`, `scroll`, `width`, `height`…), plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly T[]` (`T extends CardItem`) | required | The cards, row by row. |
| `title` | `string` | | Heading above the grid. |
| `columns` | `number` | `6` (poster), `4` (landscape) | Cards per row. |
| `variant` | `"poster" \| "landscape"` | `"poster"` | Card shape. |
| `cardWidth` | `number` | the variant's | Artwork width. |
| `showText` | `boolean` | the variant's | Titles under the cards. |
| `rowGap` | `number` | `spacing.lg` | Space between rows. |
| `onSelect` | `(item: T, index: number) => void` | | Enter on a card. |
| `onFocusItem` | `(item: T, index: number) => void` | | A card received focus. |
| `renderItem` | `(item: T, index: number) => Element` | | Draws each item instead of a `Card`. |
| `fallback` | `Element` | | Shown instead of the grid when `items` is empty. |
| `height` | `number` | | Height of the grid, heading included; rows scroll inside it. The grid clips them with room to spare outside its `width` and `height` (the theme's `focus.ringWidth` plus `spacing.xs` on every side), so a focused card at an edge keeps its whole ring. |
| `flat` | `boolean` | `false` | Puts the heading and the rows straight into the parent vertical `List`, so the screen scrolls as one page (see above). `x` places every row, `rowGap` adds space above each row after the first, on top of the parent's gap, and `autofocus` focuses the first card. `height`, `scrollBar` and the list props are not used. Read once. |
| `scrollBar` | `ScrollBarFeature` | | A scroll bar over the grid's right edge, under the heading; give the grid a `width` and a `height`, for the pointer: `scrollBar()` from [`@tvui-kit/component/scroll-bar`](/components/scroll-bar). |

## Focus and remote keys

- **Left / Right** move within a row.
- **Up / Down** move between rows and keep the column; a shorter last row takes its last card.
- **Enter** calls `onSelect`.
- The rows scroll to keep the focused one in view. With `flat`, the screen's list scrolls instead.

## Mouse and pointer

With [`usePointer`](/base/pointer) running, hovering a card shows its hover look and a click focuses it (and moves the remembered column with it) and calls `onSelect`. The vertical wheel moves a row up or down, which scrolls the grid. With a `scrollBar`, the wheel and the trackpad scroll the rows by pixels instead, and the bar's thumb drags them.

## Accessibility

Each card announces its own label ([Card](/blocks/card#accessibility)).

## Theme tokens

`typography.md` (heading), `spacing.sm`, `spacing.lg` (row gap), `spacing.md` (card gap), and the [Card](/blocks/card#theme-tokens) tokens.
