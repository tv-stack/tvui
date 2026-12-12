import { expect, test, vi } from "vitest";
import { createSignal, flush } from "solid-js";
import { mount, type TestNode } from "@tvui-kit/adapter-test";
import type { GridArea } from "@tvui-kit/core";
import { Box, Focusable } from "../host";
import { List } from "../list";
import { GridItem, GridLayout, type GridLayoutProps } from "./GridLayout";
import { gridEditor } from "./edit";

const dash: GridArea[] = [
  { id: "hero", col: 0, row: 0, colSpan: 2, rowSpan: 2 },
  { id: "clock", col: 2, row: 0 },
  { id: "weather", col: 3, row: 0 },
  { id: "news", col: 2, row: 1, colSpan: 2 },
];
const names: Record<string, string> = { hero: "Now playing", clock: "Clock", weather: "Weather", news: "News" };

// 4 columns of 100 with gaps of 10; rows of 100.
function Dash(props: Partial<GridLayoutProps> & { onPress?: (id: string) => void }) {
  return (
    <GridLayout cols={4} width={430} rowHeight={100} gap={10} defaultAreas={dash} {...props}>
      {Object.keys(names).map((id) => (
        <GridItem id={id} label={names[id]} onPress={() => props.onPress?.(id)} />
      ))}
    </GridLayout>
  );
}

const item = (root: TestNode, label: string) => root.find((n) => n.kind === "focusable" && n.label?.startsWith(label) === true)!;
const box = (n: TestNode) => [n.get("x"), n.get("y"), n.get("width"), n.get("height")];

test("items sit in their areas; the grid is as tall as its rows", async () => {
  const { root } = await mount(() => <Dash />);
  expect(root.get("height")).toBe(210);
  expect(box(item(root, "Now playing"))).toEqual([0, 0, 210, 210]);
  expect(box(item(root, "Weather"))).toEqual([330, 0, 100, 100]);
  expect(box(item(root, "News"))).toEqual([220, 110, 210, 100]);
  const { root: tall } = await mount(() => <Dash minRows={4} />);
  expect(tall.get("height")).toBe(430);
});

test("the arrows move focus to the item on that side and pass through at the edges", async () => {
  const onPress = vi.fn();
  const { root, host } = await mount(() => <Dash onPress={onPress} />);
  item(root, "Now playing").focus();
  expect(host.key("right")).toBe(true);
  expect(host.focused()!.label).toBe("Clock");
  host.key("right");
  expect(host.focused()!.label).toBe("Weather");
  host.key("down");
  expect(host.focused()!.label).toBe("News");
  host.key("left");
  expect(host.focused()!.label).toBe("Now playing");
  expect(host.key("left")).toBe(false);
  expect(host.key("up")).toBe(false);
  host.key("enter");
  expect(onPress).toHaveBeenCalledWith("hero");
});

test("inside a list, focus leaves the grid at its edge", async () => {
  const { root, host } = await mount(() => (
    <List orientation="vertical">
      <Dash />
      <Focusable label="Settings" />
    </List>
  ));
  root.focus();
  expect(host.focused()!.label).toBe("Now playing");
  host.key("down");
  expect(host.focused()!.label).toBe("Settings");
});

test("controlled areas move the items", async () => {
  const { root } = await mount(() => <Dash areas={[{ id: "hero", col: 1, row: 0 }]} />);
  expect(box(item(root, "Now playing"))).toEqual([110, 0, 100, 100]);
  // An item without an area is hidden.
  expect(item(root, "Clock").get("hidden")).toBe(true);
});

test("without an editor, editing changes nothing: OK presses", async () => {
  const onPress = vi.fn();
  const { root, host } = await mount(() => <Dash editing onPress={onPress} />);
  item(root, "Clock").focus();
  host.key("enter");
  expect(onPress).toHaveBeenCalledWith("clock");
});

test("remote editing: OK picks up, arrows move, OK resizes, OK drops", async () => {
  const onAreasChange = vi.fn();
  const placeholder = vi.fn(() => <Box />);
  const { root, host } = await mount(() => (
    <Dash editor={gridEditor()} editing onAreasChange={onAreasChange} placeholder={placeholder} />
  ));
  const clock = item(root, "Clock");
  expect(clock.label).toBe("Clock, column 3, row 1, 1 by 1");
  clock.focus();
  host.key("enter");
  expect(clock.states.has("$pressed")).toBe(true);
  expect(host.spoken.at(-1)).toMatch(/^Clock picked up, column 3, row 1, 1 by 1\. Arrows move it/);
  expect(placeholder).toHaveBeenCalled();
  // Right: Clock and Weather swap; focus stays on Clock.
  host.key("right");
  expect(box(clock)).toEqual([330, 0, 100, 100]);
  expect(box(item(root, "Weather"))).toEqual([220, 0, 100, 100]);
  expect(host.focused()).toBe(clock);
  expect(host.spoken.at(-1)).toBe("column 4, row 1, 1 by 1");
  expect(onAreasChange).not.toHaveBeenCalled();
  host.key("enter");
  expect(host.spoken.at(-1)).toMatch(/^Resizing Clock/);
  host.key("down");
  expect(box(clock)).toEqual([330, 0, 100, 210]);
  host.key("enter");
  expect(clock.states.has("$pressed")).toBe(false);
  expect(host.spoken.at(-1)).toBe("Clock dropped, column 4, row 1, 1 by 2");
  const saved = onAreasChange.mock.lastCall![0] as GridArea[];
  expect(saved.find((a) => a.id === "clock")).toMatchObject({ col: 3, row: 0, rowSpan: 2 });
  // News moved down, out of the way.
  expect(saved.find((a) => a.id === "news")).toMatchObject({ row: 2 });
  // Not picked up: the arrows move focus again.
  host.key("left");
  expect(host.focused()!.label).toMatch(/^Weather/);
});

test("Back puts a picked-up item back; Back otherwise passes through", async () => {
  const onAreasChange = vi.fn();
  const { root, host } = await mount(() => <Dash editor={gridEditor()} editing onAreasChange={onAreasChange} />);
  const clock = item(root, "Clock");
  clock.focus();
  expect(host.keyDown("Back")).toBe(false);
  host.key("enter");
  host.key("left");
  expect(box(clock)[0]).not.toBe(220);
  expect(host.keyDown("Back")).toBe(true);
  expect(box(clock)).toEqual([220, 0, 100, 100]);
  expect(host.spoken.at(-1)).toBe("Clock put back");
  expect(onAreasChange).not.toHaveBeenCalled();
});

test("Shift with an arrow resizes at once", async () => {
  const onAreasChange = vi.fn();
  const { root, host } = await mount(() => <Dash editor={gridEditor()} editing onAreasChange={onAreasChange} />);
  item(root, "Weather").focus();
  host.keyDown("ArrowDown", { shift: true });
  expect(onAreasChange.mock.lastCall![0].find((a: GridArea) => a.id === "weather")).toMatchObject({ rowSpan: 2 });
  expect(box(item(root, "Weather"))).toEqual([330, 0, 100, 210]);
});

test("turning editing off drops a pickup", async () => {
  const [editing, setEditing] = createSignal(true);
  const { root, host } = await mount(() => <Dash editor={gridEditor()} editing={editing()} />);
  const clock = item(root, "Clock");
  clock.focus();
  host.key("enter");
  host.key("right");
  setEditing(false);
  flush();
  expect(clock.states.has("$pressed")).toBe(false);
  expect(box(clock)).toEqual([220, 0, 100, 100]);
  // OK presses again.
  expect(clock.label).toBe("Clock");
});

test("pointer: drag an item to move it, drag its corner to resize it", async () => {
  const onAreasChange = vi.fn();
  const { root, host } = await mount(() => <Dash editor={gridEditor()} editing onAreasChange={onAreasChange} />);
  const clock = item(root, "Clock");
  expect(clock.pointerDown(50, 50)).toBe(true);
  // The item follows the pointer: 100 px left, then the point arrives where it is drawn.
  expect(clock.pointerMove(-50, 50)).toBe(true);
  expect(box(clock)).toEqual([120, 0, 100, 100]);
  expect(clock.props.transition?.x).toBeUndefined();
  expect(clock.states.has("$pressed")).toBe(true);
  clock.pointerMove(-60, 50);
  expect(box(clock)).toEqual([10, 0, 100, 100]);
  clock.pointerUp(-60, 50);
  const moved = onAreasChange.mock.lastCall![0] as GridArea[];
  expect(moved.find((a) => a.id === "clock")).toMatchObject({ col: 0, row: 0 });
  expect(box(clock)).toEqual([0, 0, 100, 100]);
  expect(host.spoken.at(-1)).toBe("Clock dropped, column 1, row 1, 1 by 1");
  // Resize from the bottom-right corner.
  const weather = item(root, "Weather");
  weather.pointerDown(90, 90);
  weather.pointerMove(90, 200);
  expect(box(weather)).toEqual([330, 0, 100, 210]);
  weather.pointerUp(90, 200);
  expect(onAreasChange.mock.lastCall![0].find((a: GridArea) => a.id === "weather")).toMatchObject({ rowSpan: 2 });
});

test("pointer: a canceled drag puts the item back; a press without a move does nothing", async () => {
  const onAreasChange = vi.fn();
  const onPress = vi.fn();
  const { root } = await mount(() => <Dash editor={gridEditor()} editing onAreasChange={onAreasChange} onPress={onPress} />);
  const clock = item(root, "Clock");
  clock.pointerDown(50, 50);
  clock.pointerMove(-100, 50);
  clock.pointerUp(-100, 50, { canceled: true });
  expect(box(clock)).toEqual([220, 0, 100, 100]);
  clock.click(50, 50);
  expect(onAreasChange).not.toHaveBeenCalled();
  expect(onPress).not.toHaveBeenCalled();
});

test("locked areas are neither picked up by the pointer nor pushed away", async () => {
  const onAreasChange = vi.fn();
  const areas: GridArea[] = [
    { id: "clock", col: 0, row: 0 },
    { id: "weather", col: 1, row: 0, locked: true },
  ];
  const { root, host } = await mount(() => (
    <Dash areas={areas} editor={gridEditor({ compact: "none" })} editing onAreasChange={onAreasChange} />
  ));
  expect(item(root, "Weather").pointerDown(50, 50)).toBe(false);
  item(root, "Clock").focus();
  host.key("enter");
  host.key("right");
  host.key("enter");
  host.key("enter");
  expect(onAreasChange).not.toHaveBeenCalled();
});

test("autofocus focuses the first item in reading order", async () => {
  const { host } = await mount(() => <Dash autofocus defaultAreas={[...dash].reverse()} />);
  await Promise.resolve();
  expect(host.focused()!.label).toBe("Now playing");
});
