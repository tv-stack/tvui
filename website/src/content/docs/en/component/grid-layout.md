---
title: Grid Layout
description: A dashboard of tiles on a grid, navigated with the arrows and rearranged with the remote or a pointer.
group: Component
order: 67
---

`GridLayout` lays tiles out on a grid of equal columns and fixed-height rows: a home screen, a dashboard of widgets, a sports multiview. The arrows move focus to the tile on that side. With the opt-in editor, the user rearranges and resizes the tiles: with the remote (pick up, move, resize, drop) or by dragging. It is built on the base [Grid Layout](/base/grid-layout).

## Import

```tsx
import { GridItem, GridLayout, type GridArea } from "@tvui-kit/component";
// Only for editing:
import { gridEditor } from "@tvui-kit/component/grid-layout/edit";
```

## Usage

<tv-preview name="component/grid-layout/usage"></tv-preview>

```tsx
const home: GridArea[] = [
  { id: "now", col: 0, row: 0, colSpan: 2, rowSpan: 2 },
  { id: "weather", col: 2, row: 0 },
  { id: "clock", col: 3, row: 0 },
  { id: "news", col: 2, row: 1, colSpan: 2 },
  { id: "apps", col: 0, row: 2, colSpan: 4 },
];

<GridLayout cols={4} width={1200} rowHeight={170} defaultAreas={home} autofocus>
  <GridItem id="now" title="Now playing" onPress={() => open("now")}>
    <Image src={forest} width={500} height={240} radius={12} />
  </GridItem>
  <GridItem id="weather" title="Weather">
    <Line>21° and clear</Line>
  </GridItem>
  <GridItem id="clock" title="Clock">
    <Line>20:45</Line>
  </GridItem>
  <GridItem id="news" title="News">
    <Line muted>Three new episodes tonight</Line>
  </GridItem>
  <GridItem id="apps" title="Apps">
    <Line muted>Movies · Music · Photos · Settings</Line>
  </GridItem>
</GridLayout>;
```

Each `GridItem` fills the area with its `id`: a `colors.surface` card with a `title`, and whatever you put in it. Focus moves to the nearest tile on the side of the arrow, so Down from Weather goes to News and Down from News goes to Apps. At the grid's edge the key passes on to the page.

### Editing

<tv-preview name="component/grid-layout/editing"></tv-preview>

```tsx
const [areas, setAreas] = createSignal(home);
const [edit, setEdit] = createSignal(true);

<List orientation="vertical" gap={32} width={1200} autofocus>
  <Box direction="row" gap={24} height={56}>
    <Button variant="secondary" onPress={() => setEdit((e) => !e)}>
      {edit() ? "Done" : "Edit layout"}
    </Button>
    <Button variant="ghost" onPress={() => setAreas(home)}>
      Reset
    </Button>
  </Box>
  <GridLayout
    cols={4}
    width={1200}
    rowHeight={160}
    areas={areas()}
    onAreasChange={setAreas}
    editor={gridEditor()}
    editing={edit()}
  >
    <Tiles />
  </GridLayout>
</List>;
```

`<Tiles />` stands for the five tiles above. While `editing` is on, each tile shows a grip in its corner:

1. **OK** picks the focused tile up: it lifts, with a `colors.primary` border, and a placeholder shows where it will land. The arrows move it a cell at a time; tiles in the way swap with it or move down, and the rest float up.
2. **OK** again switches to resizing (the grip turns `colors.primary`): Right and Down grow it, Left and Up shrink it.
3. **OK** a third time drops it, and `onAreasChange` saves the layout. **Back** puts it back.

Shift with an arrow resizes the focused tile at once. With a pointer, drag a tile to move it, or its corner grip to resize it.

### Locked tiles and free placement

<tv-preview name="component/grid-layout/locked"></tv-preview>

```tsx
const board: GridArea[] = [
  { id: "a", col: 0, row: 0, colSpan: 2, locked: true },
  { id: "b", col: 2, row: 0, colSpan: 2 },
  { id: "c", col: 0, row: 2, colSpan: 3 },
  { id: "d", col: 4, row: 1, colSpan: 2, minColSpan: 2, maxColSpan: 2 },
];

<GridLayout
  cols={6}
  width={1200}
  rowHeight={140}
  minRows={4}
  areas={areas()}
  onAreasChange={setAreas}
  editor={gridEditor({ compact: "none" })}
  editing
  autofocus
>
  <GridItem id="a" title="Pinned">
    <Line muted>Locked: stays put</Line>
  </GridItem>
  <GridItem id="b" title="Free" />
  <GridItem id="c" title="Free, wide" />
  <GridItem id="d" title="Two wide">
    <Line muted>Always 2 columns</Line>
  </GridItem>
</GridLayout>;
```

`compact: "none"` leaves tiles where they are dropped, gaps and all (the default `"vertical"` floats them up, `"horizontal"` to the left). A `locked` area is neither picked up nor pushed away, and nothing is dropped onto it. `minColSpan`, `maxColSpan`, `minRowSpan` and `maxRowSpan` bound a resize. `minRows` keeps the grid that many rows high. The other options of `gridEditor` are on the [base page](/base/grid-layout#editing).

## Props

### GridLayout

Every base [GridLayout](/base/grid-layout#gridlayout) prop except `placeholder` (`areas`, `defaultAreas`, `onAreasChange`, `cols`, `width`, `rowHeight`, `minRows`, `motion`, `editor`, `editing`, `autofocus`), plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `gap` | `number` | `spacing.md` | Space between columns and rows. |

### GridItem

Every base [GridItem](/base/grid-layout#griditem) prop (`id`, `onPress`, `label`, `disabled`…), plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | | A heading at the top. Also announced, unless `label` is set. |
| `children` | `Element` | | The tile's content, under the title. |

## States

| State | Look |
| --- | --- |
| Focused | The `colors.ring` ring. |
| Editing | A grip in the bottom-right corner (not on a locked tile). |
| Picked up, dragged | A `colors.primary` border, slightly larger; a translucent `colors.primary` placeholder where it will land. |
| Resizing | The grip turns `colors.primary`. |
| Disabled | Faded. |

## Focus and remote keys

| Key | Action |
| --- | --- |
| Arrows | Move focus to the nearest tile on that side; at the edge, out of the grid. |
| OK (Enter) | Presses the tile. While editing: picks up, switches to resizing, drops. |
| Arrows, while picked up | Move the tile a cell, or resize it. |
| Shift + arrows, while editing | Resize the focused tile at once. |
| Back, Escape, while picked up | Put the tile back. |

## Mouse and pointer

Hover marks a tile and a click focuses and presses it. While editing, drag a tile to move it and drag its corner grip to resize it; the other tiles make room as it moves.

## Accessibility

A tile is read by its title; while editing, with its place and size: `"Weather, column 3, row 1, 1 by 1"`. Picking up, every move, dropping and putting back are announced.

## Adapters

Built from the base parts: it works under every adapter. An [Image](/components/image) inside a tile needs the adapter's image extension.

## Theme tokens

`colors.surface`, `surfaceForeground`, `ring`, `primary`, `mutedForeground`; `typography.fontFamily`, `md`; `spacing.sm`, `md`; `radius.lg`; `focus.ringWidth`; `motion.duration`, `motion.easing`.
