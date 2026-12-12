// A long CardGrid makes only the rows near the view and the focus: the others are empty boxes of their
// height, so the page is as long as the whole grid (and its scroll bar's thumb as short). Focus given
// to a far row (focus memory) lands on its stand-in, which makes the row and hands the focus on.
import { afterEach, expect, test, vi } from "vitest";
import { flush } from "solid-js";
import type { ElementNode } from "@solidtv/solid";
import { Box, List, extendAdapter } from "@tvui-kit/base";
import { ScrollBar } from "@tvui-kit/base/scroll-bar";
import { CardGrid } from "@tvui-kit/block/grid";
import { mountWithPointer } from "./harness";
import { solidtv } from "../src";
import { scroll, scrollMetrics } from "../src/scroll";
import { scrolled } from "../src/view";

let pointer: ReturnType<typeof mountWithPointer>;
afterEach(() => pointer.cleanup());

const ROWS = 10;
const items = Array.from({ length: ROWS * 7 }, (_, i) => ({ id: `t${i}`, title: `Title ${i}` }));

/** A screen's page list at the top of a 1080 stage, holding a flat grid of ten rows of seven. */
async function mountGrid() {
  let frameTime = 0;
  vi.stubGlobal("requestAnimationFrame", (cb: (t: number) => void) => setTimeout(() => cb((frameTime += 16)), 16));
  vi.stubGlobal("cancelAnimationFrame", (h: ReturnType<typeof setTimeout>) => clearTimeout(h));
  let page!: ElementNode;
  pointer = mountWithPointer(
    () => (
      <Box width={1920} height={1080}>
        <List ref={page} orientation="vertical" y={0} gap={0} width={1920} scroll="edge">
          <CardGrid flat autofocus items={items} columns={7} cardWidth={200} rowGap={40} />
        </List>
        <ScrollBar target={() => page} x={1904} height={1080} />
      </Box>
    ),
    {},
    extendAdapter(solidtv, scroll),
  );
  // The y a flex layout gives each row's box (the harness lays out without writing it).
  let y = 0;
  for (const row of page.children as ElementNode[]) {
    row.y = y;
    y += row.height;
  }
  page.height = y;
  scrolled();
  flush();
  // The rows out of view are made once the scroll has settled.
  await pointer.wait(400);
  return { page, total: y };
}

/** The row boxes whose cards are made. */
const made = (page: ElementNode) =>
  (page.children as ElementNode[]).flatMap((row, r) => ((row.children.at(-1) as ElementNode).children.length > 0 ? [r] : []));

test("only the rows near the view are made; the others keep their height", async () => {
  const { page, total } = await mountGrid();
  const rows = page.children as ElementNode[];
  expect(rows).toHaveLength(ROWS);
  // Every row box is as tall as its row, made or not.
  expect(new Set(rows.slice(1).map((r) => r.height)).size).toBe(1);
  const shown = made(page);
  // The rows that show in 1080 and those within a row's height below (the buffer), and no more.
  const near = rows.flatMap((row, r) => (row.y < 1080 + rows[1]!.height ? [r] : []));
  expect(shown).toEqual(near);
  expect(shown.length).toBeLessThan(ROWS);
  // The page's length is the whole grid's: a scroll bar's thumb is sized for every row.
  expect(scrollMetrics(page, "vertical").content).toBe(total);
});

test("focus given to a far row makes it, focuses its card and scrolls the page to show it", async () => {
  const { page } = await mountGrid();
  const far = (page.children as ElementNode[])[8]!;
  const standIn = far.children.at(-1) as ElementNode;
  expect(standIn.children).toHaveLength(0);
  solidtv.focus(standIn);
  flush();
  await pointer.wait(50);
  const row = far.children.at(-1) as ElementNode;
  expect(row.children).toHaveLength(7);
  const label = () => pointer.active()?.announce;
  expect(label()).toBe("Title 56");
  // The page rests where the keys would have left it: the row ends at the stage's end.
  expect(-(page.y ?? 0)).toBe(far.y + far.height - 1080);
  // Down goes on to the next row, which is made too.
  await pointer.key("ArrowDown", 40);
  await pointer.wait(400);
  expect(label()).toBe("Title 63");
});

test("the keys page down through rows made as they come, and the rows left far behind go", async () => {
  const { page } = await mountGrid();
  for (let i = 0; i < 7; i++) {
    await pointer.key("ArrowDown", 40);
    await pointer.wait(400);
    scrolled();
    flush();
    await pointer.wait(400);
  }
  expect(pointer.active()?.announce).toBe("Title 49");
  const shown = made(page);
  expect(shown).toContain(7);
  expect(shown).not.toContain(0);
});

test("Down from a focused row the wheel scrolled far away goes to the row below, made and scrolled into view", async () => {
  const { page } = await mountGrid();
  await pointer.focus((page.children[0] as ElementNode).children.at(-1)!.children[2] as ElementNode);
  expect(pointer.active()?.announce).toBe("Title 2");
  await pointer.move(960, 500);
  (pointer.window as EventTarget).dispatchEvent(
    Object.assign(new Event("wheel"), { deltaX: 0, deltaY: 2400, deltaMode: 0, wheelDeltaY: -2400, clientX: 960, clientY: 500, pageX: 960, pageY: 500 }),
  );
  await pointer.wait(400);
  scrolled();
  flush();
  await pointer.wait(400);
  // At the page's end: rows 0 and 1 are far above the view.
  expect(page.y).toBeLessThan(-2000);
  const e = Object.assign(new Event("keydown", { cancelable: true }), { key: "ArrowDown", keyCode: 40 });
  Object.defineProperty(e, "isTrusted", { value: true });
  (pointer.window as EventTarget).dispatchEvent(e);
  await pointer.key("ArrowDown", 40);
  await pointer.wait(400);
  // The card below the focus, not one of the rows the wheel showed.
  expect(pointer.active()?.announce).toBe("Title 9");
  const row = (page.children as ElementNode[])[1]!;
  const top = (page.y ?? 0) + row.y;
  expect(top).toBeGreaterThanOrEqual(0);
  expect(top + row.height).toBeLessThanOrEqual(1080);
});
