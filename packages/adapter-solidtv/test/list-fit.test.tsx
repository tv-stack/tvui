import { afterEach, expect, test } from "vitest";
import type { ElementNode } from "@solidtv/solid";
import { Box, Button, List, extendAdapter } from "@tvui-kit/base";
import { ScrollBar } from "@tvui-kit/base/scroll-bar";
import { mountWithPointer } from "./harness";
import { solidtv } from "../src";
import { scroll } from "../src/scroll";

const adapter = extendAdapter(solidtv, scroll);
let pointer: ReturnType<typeof mountWithPointer>;
afterEach(() => pointer.cleanup());

/** A row of `count` 200-wide tabs (its width laid out to them) at x 150 on a 1920 stage, its second tab selected (a top nav on its second section). */
function row(count: number) {
  let list!: ElementNode;
  pointer = mountWithPointer(
    () => (
      <Box width={1920} height={1080}>
        <List ref={list} x={150} gap={0} width={count * 200} height={80} selected={1}>
          {Array.from({ length: count }, (_, i) => (
            <Button label={`Tab ${i}`} x={i * 200} width={200} height={80} />
          ))}
        </List>
        <ScrollBar target={() => list} orientation="horizontal" y={80} width={1770} />
      </Box>
    ),
    {},
    adapter,
  );
  return list;
}

const right = () => pointer.key("ArrowRight", 39);

/** What the renderer does after each flex layout of the row: the list's onLayout, which scrolls a list with a `selected`. */
const laidOut = (list: ElementNode) => (list.onLayout as unknown as (this: ElementNode, n: ElementNode) => void).call(list, list);

test("a row whose tabs fit never scrolls: not on layout with a selected tab that is not the first, nor by focus", async () => {
  const list = row(5);
  laidOut(list);
  expect(list.x).toBe(150);
  await pointer.focus(list);
  await right();
  await right();
  expect(pointer.active()).toBe(list.children[3]);
  expect(list.x).toBe(150);
  await pointer.key("ArrowLeft", 37);
  expect(list.x).toBe(150);
});

test("nor by a sideways wheel over it", async () => {
  const list = row(5);
  await pointer.move(400, 40);
  pointer.window.dispatchEvent(Object.assign(new Event("wheel"), { pageX: 400, pageY: 40, clientX: 400, clientY: 40, deltaX: 120, deltaY: 0, deltaMode: 0 }));
  await pointer.wait(64);
  expect(list.x).toBe(150);
});

test("a row that overflows still scrolls by focus", async () => {
  const list = row(20);
  laidOut(list);
  await pointer.focus(list);
  for (let i = 0; i < 10; i++) await right();
  expect(list.x).toBeLessThan(150);
});
