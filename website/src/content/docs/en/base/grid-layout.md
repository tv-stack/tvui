---
title: Grid Layout
description: An unstyled dashboard of items on a grid, navigated spatially and, opt-in, edited with the remote or a pointer.
group: Base
order: 47
---

`GridLayout` places items on a grid of equal columns and fixed-height rows: a home screen of tiles, a dashboard of widgets. Each `GridItem` fills an area (a column, a row and how many of each it spans). The arrows move focus to the item on that side, and leave the grid at its edges.

With an editor from `@tvui-kit/base/grid-layout/edit`, the user rearranges the grid: OK picks an item up, the arrows move and resize it, and the others make room. A pointer drags items and their corners. The editor is a separate module: a grid that is only shown does not ship it.

## Import

```tsx
import { GridItem, GridLayout, type GridArea } from "@tvui-kit/base";
// Only for editing:
import { gridEditor } from "@tvui-kit/base/grid-layout/edit";
```

## Usage

<tv-preview name="base/grid-layout/usage"></tv-preview>

```tsx
const areas: GridArea[] = [
  { id: "a", col: 0, row: 0, colSpan: 2, rowSpan: 2 },
  { id: "b", col: 2, row: 0 },
  { id: "c", col: 3, row: 0 },
  { id: "d", col: 2, row: 1, colSpan: 2 },
];

<GridLayout
  cols={4}
  width={1200}
  rowHeight={240}
  gap={24}
  defaultAreas={areas}
  autofocus
>
  <GridItem id="a" label="Now playing" style={look}>
    <Text>Now playing</Text>
  </GridItem>
  <GridItem id="b" label="Weather" style={look}>
    <Text>Weather</Text>
  </GridItem>
  <GridItem id="c" label="Clock" style={look}>
    <Text>Clock</Text>
  </GridItem>
  <GridItem id="d" label="News" style={look}>
    <Text>News</Text>
  </GridItem>
</GridLayout>;
```

`look` is a box style with a `$focus` ring. From Now playing, Right goes to Weather and Down leaves the grid; from News, Left goes back to Now playing. The grid is as tall as its rows (`minRows` keeps empty rows).

### Editing

<tv-preview name="base/grid-layout/editing"></tv-preview>

```tsx
const [layout, setLayout] = createSignal(areas);
const [edit, setEdit] = createSignal(true);

<List orientation="vertical" gap={32} autofocus>
  <Button
    style={{ ...look, width: 280, height: 64 }}
    onPress={() => setEdit((e) => !e)}
  >
    <Text>{edit() ? "Done" : "Edit layout"}</Text>
  </Button>
  <GridLayout
    cols={4}
    width={1200}
    rowHeight={200}
    gap={24}
    areas={layout()}
    onAreasChange={setLayout}
    editor={gridEditor()}
    editing={edit()}
    placeholder={(r) => (
      <Box
        x={r.x}
        y={r.y}
        width={r.width}
        height={r.height}
        radius={12}
        color="#3b82f64d"
      />
    )}
  >
    <Tiles />
  </GridLayout>
</List>;
```

`<Tiles />` stands for the four items of the first example. While `editing` is on, OK no longer presses an item:

1. **OK** picks the focused item up (its `$pressed` state). The arrows move it a cell at a time; items in the way swap with it or move down, and the rest float up.
2. **OK** again switches to resizing: Right and Down grow it, Left and Up shrink it.
3. **OK** a third time drops it: `onAreasChange` hears the new layout. **Back** puts it back where it was.

Shift with an arrow resizes the focused item at once. `placeholder` draws where the item will land. Turning `editing` off drops a pickup that is in progress.

`gridEditor(options)` takes:

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `compact` | `"vertical" \| "horizontal" \| "none"` | `"vertical"` | Where items float to after an edit: up, left, or nowhere. |
| `preventCollision` | `boolean` | `false` | Refuse an edit that overlaps an item, instead of pushing it away. |
| `maxRows` | `number` | | Rows the grid may not grow past. |
| `grip` | `number` | `48` | The corner, in pixels, where a pointer press resizes. |

An area with `locked: true` is neither moved nor pushed away; `minColSpan`, `maxColSpan`, `minRowSpan` and `maxRowSpan` bound its resizing.

### Layout arithmetic

The grid's arithmetic is in `@tvui-kit/core`: `gridRect` (where an area sits in pixels), `gridCellAt` (the cell under a point), `gridNeighbor` (the item an arrow goes to) and `gridReadingOrder`. Editing is in `@tvui-kit/core/grid-edit`: `moveArea`, `resizeArea`, `compactAreas`, and `reflowAreas`, which lays a layout out again on fewer columns (a narrower screen):

```tsx
import { reflowAreas } from "@tvui-kit/core/grid-edit";

const narrow = reflowAreas(areas, 2);
```

## Props

### GridLayout

Every [Box](/base/host#box) prop except `height`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `areas` | `GridArea[]` | | Where each item sits, by `id` (controlled). |
| `defaultAreas` | `GridArea[]` | | The layout to start from (uncontrolled). Read once. |
| `onAreasChange` | `(areas: GridArea[]) => void` | | Called with the layout an edit leaves. |
| `cols` | `number` | `12` | Number of columns. |
| `width` | `number` | | Width of the grid. |
| `rowHeight` | `number` | | Height of one row. |
| `gap` | `number` | `0` | Space between columns and rows. |
| `minRows` | `number` | | The grid is at least this many rows high. |
| `motion` | `Motion \| false` | 200 ms | How items slide to a new place. |
| `editor` | `GridEditor` | | `gridEditor()`: makes the grid editable. Read once. |
| `editing` | `boolean` | `false` | With an editor: items are moved and resized instead of pressed. |
| `placeholder` | `(rect: GridRect) => Element` | | Draws where the edited item will land. |
| `autofocus` | `boolean` | `false` | The first item takes focus when it mounts. |

### GridArea

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | The item it belongs to. |
| `col`, `row` | `number` | Its first column and row, from 0. |
| `colSpan`, `rowSpan` | `number` | Columns and rows it spans. Default 1. |
| `minColSpan`, `maxColSpan`, `minRowSpan`, `maxRowSpan` | `number` | Bounds for resizing. |
| `locked` | `boolean` | Not moved, resized or pushed by an edit. |

### GridItem

Every [Focusable](/base/host#focusable) prop except `x`, `y`, `width` and `height`, plus `id`: the area it fills. An item without an area is hidden.

### useGridLayout

`useGridLayout()` returns the nearest grid's state: `areas()` (the layout shown, an edit's preview while one is in progress), `metrics()`, `editing()`, `active()` (the item being edited and whether it is moved or resized) and `rect(id)` (where an item is drawn).

## States

| State | When |
| --- | --- |
| `$focus` | The item has focus. |
| `$pressed` | The item is picked up or dragged. |
| `$disabled` | `disabled` is set. |

## Focus and remote keys

| Key | Action |
| --- | --- |
| Arrows | Move focus to the nearest item on that side, preferring one that lines up. At an edge the key passes on. |
| OK (Enter) | Presses the item. While editing: picks up, switches to resizing, drops. |
| Arrows, while picked up | Move the item a cell, or resize it. |
| Shift + arrows, while editing | Resize the focused item at once. |
| Back, Escape, while picked up | Put the item back. |

## Mouse and pointer

A click focuses and presses an item; hover marks it. While editing, drag an item to move it (it follows the pointer, and the others make room) and drag its bottom-right corner to resize it. A drop saves the layout; a canceled drag puts it back.

## Accessibility

An item is read by its `label`; while editing, with its place and size: `"Weather, column 3, row 1, 1 by 1"`. Every editing step is announced: `"Weather picked up, column 3, row 1, 1 by 1. Arrows move it, OK resizes it, Back puts it back."`, each new place, `"Weather dropped, column 4, row 1, 1 by 2"` and `"Weather put back"`.

## Adapters

Built from `Focusable` and boxes: it works under every adapter.

## Theme tokens

None. The styled [Grid Layout](/components/grid-layout) reads the theme.
