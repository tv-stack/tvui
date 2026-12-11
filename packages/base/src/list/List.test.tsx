import { expect, test, vi } from "vitest";
import { createSignal, flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Button } from "../button";
import { List, VirtualList } from "./List";

test("a horizontal list moves focus with Left/Right, skips disabled items and stops at the ends", async () => {
  const onSelectedChange = vi.fn();
  const { root, host } = await mount(() => (
    <List gap={12} onSelectedChange={onSelectedChange} autofocus>
      <Button label="One" />
      <Button label="Two" disabled />
      <Button label="Three" />
    </List>
  ));
  expect(root.orientation).toBe("horizontal");
  expect(root.get("gap")).toBe(12);
  expect(host.focused()?.label).toBe("One");
  expect(host.key("down")).toBe(false);
  expect(host.key("right")).toBe(true);
  expect(host.focused()?.label).toBe("Three");
  expect(onSelectedChange).toHaveBeenLastCalledWith(2);
  expect(host.key("right")).toBe(false);
});

test("a vertical list moves with Up/Down, starts at `selected` and wraps on request", async () => {
  const { root, host } = await mount(() => (
    <List orientation="vertical" selected={1} wrap>
      <Button label="One" />
      <Button label="Two" />
    </List>
  ));
  root.focus();
  expect(host.focused()?.label).toBe("Two");
  host.key("down");
  expect(host.focused()?.label).toBe("One");
});

test("nested lists: a key the inner list does not handle goes to the outer one", async () => {
  const { host } = await mount(() => (
    <List orientation="vertical" autofocus>
      <List>
        <Button label="A1" />
        <Button label="A2" />
      </List>
      <List>
        <Button label="B1" />
      </List>
    </List>
  ));
  host.key("right");
  expect(host.focused()?.label).toBe("A2");
  host.key("down");
  expect(host.focused()?.label).toBe("B1");
});

test("VirtualList renders its items from `each` and navigates them", async () => {
  const [items, setItems] = createSignal(["a", "b"]);
  const { root, host } = await mount(() => (
    <VirtualList each={items()} displaySize={4} autofocus>
      {(item) => <Button label={item()} />}
    </VirtualList>
  ));
  expect(root.children.map((c: { label?: string }) => c.label)).toEqual(["a", "b"]);
  setItems(["a", "b", "c"]);
  flush();
  expect(root.children).toHaveLength(3);
  host.key("right");
  expect(host.focused()?.label).toBe("b");
});
