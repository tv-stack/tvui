import { expect, test, vi } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { Box, List, type ScrollBarFeature, type ScrollBarSlot } from "@tvui-kit/component";
import { ContentRail } from ".";
import { ContinueWatchingRail } from "../continue-watching";

const items = [1, 2, 3, 4].map((i) => ({ id: i, title: `Title ${i}`, progress: i === 1 ? 0 : i === 4 ? 1 : 0.5 }));

test("Left and Right move between cards; Enter and focus report the item", async () => {
  const onSelect = vi.fn();
  const onFocusItem = vi.fn();
  const { root, host } = await mount(() => <ContentRail title="Trending" items={items} autofocus onSelect={onSelect} onFocusItem={onFocusItem} />);
  await Promise.resolve();
  expect(root.find((n) => n.kind === "text")!.text).toBe("Trending");
  expect(host.focused()!.label).toBe("Title 1");
  host.key("right");
  expect(host.focused()!.label).toBe("Title 2, 50% watched");
  expect(onFocusItem).toHaveBeenLastCalledWith(items[1], 1);
  host.key("enter");
  expect(onSelect).toHaveBeenCalledWith(items[1], 1);
  const list = root.find((n) => n.kind === "list")!;
  expect(list.orientation).toBe("horizontal");
  expect(list.props.scroll).toBe("auto");
});

test("rails stack: Up and Down move between them", async () => {
  const { host } = await mount(() => (
    <List orientation="vertical" autofocus>
      <ContentRail title="One" items={items.slice(0, 2)} />
      <ContentRail title="Two" items={items.slice(2)} />
    </List>
  ));
  await Promise.resolve();
  expect(host.focused()!.label).toBe("Title 1");
  host.key("down");
  expect(host.focused()!.label).toBe("Title 3, 50% watched");
});

test("continue watching keeps started, unfinished items in landscape cards", async () => {
  const { root } = await mount(() => <ContinueWatchingRail items={items} />);
  const labels = [...root.walk()].filter((n) => n.kind === "focusable").map((n) => n.label);
  expect(labels).toEqual(["Title 2, 50% watched", "Title 3, 50% watched"]);
  expect(root.find((n) => n.kind === "text")!.text).toBe("Continue watching");
});

test("a scrollBar feature gets the row and the place under the cards; without one the rail is unchanged", async () => {
  const slots: ScrollBarSlot[] = [];
  const feature: ScrollBarFeature = (slot) => (slots.push(slot), <Box width={1} height={1} />);
  const { root } = await mount(() => <ContentRail title="Trending" x={64} width={1856} items={items} scrollBar={feature} />);
  await Promise.resolve();
  const slot = slots[0]!;
  expect(slot.orientation).toBe("horizontal");
  expect(slot.target()).toBe(root.find((n) => n.kind === "list"));
  expect([root.props.x, slot.x, slot.y, slot.width, slot.height]).toEqual([64, 0, 40 + 8, 1856, root.props.height - 48]);
  expect(root.children).toHaveLength(2);

  const { root: plain } = await mount(() => <ContentRail title="Trending" x={64} width={1856} items={items} />);
  expect(plain.props.direction).toBe("column");
  expect(plain.props.x).toBe(64);
});
