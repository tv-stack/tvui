import { expect, test, vi } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { Text } from "@tvui-kit/component";
import { CardGrid } from ".";

const items = Array.from({ length: 7 }, (_, i) => ({ id: i, title: `T${i}` }));

test("cuts items into rows of `columns`; the arrows move in two dimensions", async () => {
  const onSelect = vi.fn();
  const { root, host } = await mount(() => <CardGrid items={items} columns={3} autofocus onSelect={onSelect} />);
  await Promise.resolve();
  const rows = root.find((n) => n.orientation === "vertical")!.children;
  expect(rows.map((r) => r.children.length)).toEqual([3, 3, 1]);
  host.key("right");
  host.key("right");
  expect(host.focused()!.label).toBe("T2");
  // The other rows follow the column, so Down lands under the focused card.
  expect(rows[1]!.props.selected).toBe(2);
  // A shorter row takes its last card.
  expect(rows[2]!.props.selected).toBe(0);
  host.key("down");
  host.key("enter");
  expect(host.focused()!.label).toMatch(/^T[3-5]$/);
  expect(onSelect).toHaveBeenCalledOnce();
});

test("shows the fallback when there are no items", async () => {
  const { root } = await mount(() => <CardGrid title="Results" items={[]} fallback={<Text>Nothing here</Text>} />);
  const texts = [...root.walk()].filter((n) => n.kind === "text").map((n) => n.text);
  expect(texts).toEqual(["Results", "Nothing here"]);
  expect(root.find((n) => n.kind === "list")).toBeUndefined();
});
