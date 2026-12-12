import { afterEach, describe, expect, test, vi } from "vitest";
import { Box, Button, List, extendAdapter } from "@tvui-kit/base";
import { ScrollBar } from "@tvui-kit/base/scroll-bar";
import { type ElementNode } from "@solidtv/solid";
import { mountWithPointer } from "./harness";
import { solidtv } from "../src";
import { scroll } from "../src/scroll";
import { dragScroll } from "../src/drag-scroll";

let pointer: ReturnType<typeof mountWithPointer>;
afterEach(() => {
  pointer.cleanup();
  vi.restoreAllMocks();
});

describe("the pointer alone", () => {
  /** Two buttons: an enabled one at 0..100 and one at 200..300 that may be disabled. */
  const mount = (disabled = false) =>
    (pointer = mountWithPointer(() => (
      <Box width={400} height={100}>
        <Button width={100} height={100} />
        <Button x={200} width={100} height={100} disabled={disabled} />
      </Box>
    )));

  test("over a pressable it is `pointer`; off it, the page's own", async () => {
    mount();
    expect(pointer.cursor()).toBe("");
    await pointer.move(50, 50);
    expect(pointer.cursor()).toBe("pointer");
    await pointer.move(150, 50);
    expect(pointer.cursor()).toBe("");
    await pointer.move(250, 50);
    expect(pointer.cursor()).toBe("pointer");
  });

  test("a disabled control keeps the page's own", async () => {
    mount(true);
    await pointer.move(250, 50);
    expect(pointer.cursor()).toBe("");
  });

  test("a real key and leaving the page give the page's own back", async () => {
    mount();
    await pointer.move(50, 50);
    await pointer.key("ArrowRight", 39);
    expect(pointer.cursor()).toBe("");
    await pointer.move(60, 50);
    expect(pointer.cursor()).toBe("pointer");
    pointer.mouseOut();
    expect(pointer.cursor()).toBe("");
  });

  test("the style is written only when the cursor changes", async () => {
    mount();
    let writes = 0;
    let value = "";
    Object.defineProperty(pointer.window.style, "cursor", {
      get: () => value,
      set: (v: string) => {
        writes++;
        value = v;
      },
    });
    for (let x = 10; x <= 90; x += 10) await pointer.move(x, 50);
    expect(writes).toBe(1);
    for (let x = 110; x <= 190; x += 10) await pointer.move(x, 50);
    expect(writes).toBe(2);
    expect(value).toBe("");
  });
});

describe("with scroll and drag-scroll", () => {
  /** A column of five 400-tall rows, 1800 wide in a 1920x1080 box (2000 tall: it scrolls), with a bar that drags. */
  function page() {
    let now = 0;
    vi.spyOn(Date, "now").mockImplementation(() => now);
    vi.stubGlobal("requestAnimationFrame", (cb: (t: number) => void) => setTimeout(() => cb((now += 16)), 16));
    vi.stubGlobal("cancelAnimationFrame", (h: ReturnType<typeof setTimeout>) => clearTimeout(h));
    let list!: ElementNode;
    pointer = mountWithPointer(
      () => (
        <Box width={1920} height={1080}>
          <List ref={list} orientation="vertical" gap={0} width={1800} height={2000} scroll="edge">
            {[0, 1, 2, 3, 4].map((i) => (
              <Button label={`Row ${i}`} y={i * 400} width={1800} height={400} />
            ))}
          </List>
          <ScrollBar target={() => list} x={1904} y={0} height={1080} show="always" drag />
        </Box>
      ),
      {},
      extendAdapter(solidtv, scroll, dragScroll),
    );
  }

  test("`pointer` over an item and over the bar, `grab` over the rest of a list that drags", async () => {
    page();
    await pointer.move(600, 300);
    expect(pointer.cursor()).toBe("pointer");
    await pointer.move(1850, 300);
    expect(pointer.cursor()).toBe("grab");
    await pointer.move(1910, 300);
    expect(pointer.cursor()).toBe("pointer");
    await pointer.move(1850, 300);
    expect(pointer.cursor()).toBe("grab");
  });

  test("`grabbing` while it drags, over items too; hover's cursor after the release", async () => {
    page();
    await pointer.move(600, 600);
    expect(pointer.cursor()).toBe("pointer");
    pointer.mouseDown(600, 600);
    pointer.mouseMove(600, 580);
    expect(pointer.cursor()).toBe("grabbing");
    // The hover tick runs while it drags: it does not take the cursor back.
    await pointer.wait(200);
    pointer.mouseMove(600, 400);
    expect(pointer.cursor()).toBe("grabbing");
    await pointer.mouseUp(600, 400);
    expect(pointer.cursor()).toBe("pointer");
  });

  test("a real key over the bar gives the page's own back", async () => {
    page();
    await pointer.move(1910, 300);
    expect(pointer.cursor()).toBe("pointer");
    await pointer.key("ArrowDown", 40);
    expect(pointer.cursor()).toBe("");
  });

  test("a press that does not drag keeps `pointer`", async () => {
    page();
    await pointer.move(600, 300);
    pointer.mouseDown(600, 300);
    pointer.mouseMove(603, 302);
    expect(pointer.cursor()).toBe("pointer");
    await pointer.mouseUp(603, 302);
    expect(pointer.cursor()).toBe("pointer");
  });
});
