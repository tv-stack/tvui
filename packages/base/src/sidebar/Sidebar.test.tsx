import { expect, test, vi } from "vitest";
import { flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Button } from "../button";
import { List } from "../list";
import { Sidebar, type SidebarGroup } from "./Sidebar";

const groups: SidebarGroup[] = [
  {
    items: [
      { value: "home", label: "Home", icon: "H" },
      { value: "search", label: "Search", icon: "S" },
    ],
  },
  {
    label: "Library",
    items: [
      { value: "library", label: "My list", items: [{ value: "movies", label: "Movies" }, { value: "shows", label: "Shows" }] },
      { value: "downloads", label: "Downloads", badge: 3 },
      { value: "kids", label: "Kids", disabled: true },
    ],
  },
];
const settle = async () => {
  for (let i = 0; i < 3; i++) {
    await Promise.resolve();
    flush();
  }
};

test("Up and Down move across groups, past the headings; OK goes to a page; focus enters on the current page", async () => {
  const onValueChange = vi.fn();
  const { host } = await mount(() => (
    <List>
      <Sidebar groups={groups} defaultValue="search" onValueChange={onValueChange} autofocus />
      <Button label="Content" />
    </List>
  ));
  expect(host.focused()?.label).toBe("Search, current page");
  host.key("down");
  expect(host.focused()?.label).toBe("My list, collapsed");
  host.key("down");
  expect(host.focused()?.label).toBe("Downloads, 3");
  host.key("down");
  expect(host.focused()?.label).toBe("Downloads, 3");
  host.key("enter");
  expect(onValueChange).toHaveBeenLastCalledWith("downloads");
  // Right on a plain item leaves for the content; Left comes back on the current page.
  host.key("right");
  expect(host.focused()?.label).toBe("Content");
  host.key("left");
  expect(host.focused()?.label).toBe("Downloads, 3, current page");
  host.keyDown("Home");
  await settle();
  expect(host.focused()?.label).toBe("Home");
});

test("branches: OK or Right opens one, Right steps in, Left goes to the parent and closes it", async () => {
  const onExpandedChange = vi.fn();
  const { root, host } = await mount(() => <Sidebar items={groups[1]!.items} onExpandedChange={onExpandedChange} autofocus />);
  expect(host.focused()?.label).toBe("My list, collapsed");
  host.key("right");
  expect(onExpandedChange).toHaveBeenLastCalledWith(["library"]);
  expect(host.focused()?.label).toBe("My list, expanded");
  host.key("right");
  await settle();
  expect(host.focused()?.label).toBe("Movies");
  host.key("left");
  await settle();
  expect(host.focused()?.label).toBe("My list, expanded");
  host.key("left");
  expect(host.focused()?.label).toBe("My list, collapsed");
  host.key("enter");
  expect(host.focused()?.label).toBe("My list, expanded");
  const list = root.children[0]!;
  expect(list.children.map((c) => c.label)).toEqual(["My list, expanded", "Movies", "Shows", "Downloads, 3", "Kids"]);
});

test("the current page's branch starts open", async () => {
  const { root } = await mount(() => <Sidebar items={groups[1]!.items} value="shows" />);
  expect(root.children[0]!.children.map((c) => c.label)).toContain("Shows, current page");
});

test('collapsed="auto": icons only until focus comes in, then open; it closes when focus leaves', async () => {
  const onCollapsedChange = vi.fn();
  const { root, host } = await mount(() => (
    <List>
      <Sidebar groups={groups} collapsed="auto" width={400} collapsedWidth={100} onCollapsedChange={onCollapsedChange} />
      <Button label="Content" autofocus />
    </List>
  ));
  const sidebar = root.children[0]!;
  expect(sidebar.get("width")).toBe(100);
  expect(sidebar.get("clip")).toBe(true);
  host.key("left");
  await settle();
  expect(sidebar.get("width")).toBe(400);
  expect(onCollapsedChange).toHaveBeenLastCalledWith(false);
  host.key("down");
  await settle();
  expect(sidebar.get("width")).toBe(400);
  host.key("right");
  await settle();
  expect(sidebar.get("width")).toBe(100);
  expect(onCollapsedChange).toHaveBeenLastCalledWith(true);
});

test("side right mirrors the branch keys; items draw your own way", async () => {
  const { host } = await mount(() => (
    <Sidebar
      side="right"
      items={groups[1]!.items}
      item={(item, state) => <Button label={`${item.label}${state().expanded ? " open" : ""}`} />}
      autofocus
    />
  ));
  host.key("left");
  expect(host.focused()?.children[0]!.label).toBe("My list open");
});
