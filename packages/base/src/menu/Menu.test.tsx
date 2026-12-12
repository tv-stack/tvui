import { expect, test, vi } from "vitest";
import { createSignal, flush } from "solid-js";
import { mount, type TestNode } from "@tvui-kit/adapter-test";
import { Button } from "../button";
import { List } from "../list";
import { Focusable } from "../host";
import { Menu, createMenuTrigger, type MenuEntry } from "./index";

const settle = async () => {
  for (let i = 0; i < 4; i++) {
    await Promise.resolve();
    flush();
  }
};
const items = (n: TestNode) => [...n.walk()].filter((x) => x.kind === "focusable" && x.focusable).map((x) => x.label);

function App(props: { items: readonly MenuEntry[]; onClose?: (r: string) => void; wrap?: boolean }) {
  const menu = createMenuTrigger();
  return (
    <List>
      <Button label="More" autofocus {...menu.button} />
      <Menu items={props.items} {...menu.menu} wrap={props.wrap} label="Options" onClose={(r) => (props.onClose?.(r), menu.close())} />
    </List>
  );
}

test("OK on the button opens the menu above the app; focus goes in, Up and Down move, OK chooses and closes", async () => {
  const onSelect = vi.fn();
  const onClose = vi.fn();
  const { host } = await mount(() => (
    <App
      onClose={onClose}
      items={[
        { label: "Play", onSelect },
        { type: "separator" },
        { type: "label", label: "Library" },
        { label: "Add to list", hint: "A" },
        { label: "Remove", disabled: true },
        { label: "Delete", destructive: true, description: "From this TV" },
      ]}
    />
  ));
  expect(host.overlays).toHaveLength(0);
  host.key("enter");
  await settle();
  expect(host.overlays).toHaveLength(1);
  expect(host.spoken).toContain("Options, menu");
  expect(items(host.overlays[0]!)).toEqual(["Play", "Add to list, A", "Delete, From this TV"]);
  expect(host.focused()?.label).toBe("Play");
  // Up at the top stays in the menu.
  expect(host.key("up")).toBe(true);
  expect(host.focused()?.label).toBe("Play");
  host.key("down");
  expect(host.focused()?.label).toBe("Add to list, A");
  host.key("down");
  expect(host.focused()?.label).toBe("Delete, From this TV");
  expect(host.key("down")).toBe(true);
  // Left and Right never leave it.
  expect(host.key("left")).toBe(true);
  host.key("up");
  host.key("up");
  host.key("enter");
  await settle();
  expect(onSelect).toHaveBeenCalledOnce();
  expect(onClose).toHaveBeenCalledWith("select");
  expect(host.overlays).toHaveLength(0);
  expect(host.focused()?.label).toBe("More");
});

test("Back closes it and focus goes back; a press outside closes it", async () => {
  const onClose = vi.fn();
  const { host } = await mount(() => <App onClose={onClose} items={[{ label: "One" }, { label: "Two" }]} />);
  host.key("enter");
  await settle();
  host.keyDown("Back");
  await settle();
  expect(onClose).toHaveBeenLastCalledWith("key");
  expect(host.focused()?.label).toBe("More");
  host.key("enter");
  await settle();
  host.pressOutside();
  await settle();
  expect(onClose).toHaveBeenLastCalledWith("outside");
  expect(host.overlays).toHaveLength(0);
});

test("checkbox items stay open and toggle; radio items start focused on the chosen one", async () => {
  const [subs, setSubs] = createSignal(false);
  const [quality, setQuality] = createSignal("auto");
  const { host } = await mount(() => (
    <App
      items={[
        { type: "checkbox", label: "Subtitles", checked: subs(), onCheckedChange: setSubs },
        { type: "separator" },
        ...["auto", "1080p", "720p"].map((q) => ({ type: "radio" as const, label: q, checked: quality() === q, onSelect: () => setQuality(q) })),
      ]}
    />
  ));
  host.key("enter");
  await settle();
  expect(host.focused()?.label).toBe("auto, option, selected");
  host.key("up");
  expect(host.focused()?.label).toBe("Subtitles, checkbox, not checked");
  host.key("enter");
  await settle();
  expect(subs()).toBe(true);
  expect(host.overlays).toHaveLength(1);
  expect(host.focused()?.label).toBe("Subtitles, checkbox, checked");
  host.key("down");
  host.key("down");
  host.key("enter");
  await settle();
  expect(quality()).toBe("1080p");
  expect(host.overlays).toHaveLength(0);
});

test("a submenu opens with Right or OK, beside its item; Left and Back close only it", async () => {
  const english = vi.fn();
  const { host } = await mount(() => (
    <App
      items={[
        { label: "Info" },
        { type: "submenu", label: "Audio", hint: "English", items: [{ label: "English", onSelect: english }, { label: "French" }] },
      ]}
    />
  ));
  host.key("enter");
  await settle();
  host.key("down");
  expect(host.focused()?.label).toBe("Audio, submenu, English");
  host.key("right");
  await settle();
  expect(host.focused()?.label).toBe("English");
  host.key("left");
  await settle();
  expect(host.focused()?.label).toBe("Audio, submenu, English");
  host.key("enter");
  await settle();
  expect(host.focused()?.label).toBe("English");
  host.keyDown("Back");
  await settle();
  expect(host.focused()?.label).toBe("Audio, submenu, English");
  expect(host.overlays).toHaveLength(1);
  host.key("right");
  await settle();
  host.key("enter");
  await settle();
  expect(english).toHaveBeenCalledOnce();
  expect(host.overlays).toHaveLength(0);
});

test("Home, End and type-ahead jump; wrap goes round", async () => {
  const { host } = await mount(() => <App wrap items={["Open", "Copy", "Cut", "Paste", "Close"].map((label) => ({ label }))} />);
  host.key("enter");
  await settle();
  host.keyDown("End");
  expect(host.focused()?.label).toBe("Close");
  host.keyDown("Home");
  expect(host.focused()?.label).toBe("Open");
  host.keyDown("c");
  expect(host.focused()?.label).toBe("Copy");
  host.keyDown("c");
  expect(host.focused()?.label).toBe("Cut");
  host.keyDown("Home");
  host.key("up");
  expect(host.focused()?.label).toBe("Close");
});

test("a context menu: right click opens it at the pointer, a long touch too, a tap still presses", async () => {
  vi.useFakeTimers();
  try {
    const onPress = vi.fn();
    let open!: () => boolean;
    const { root, host } = await mount(() => {
      const menu = createMenuTrigger();
      open = menu.open;
      return (
        <Box2>
          <Focusable label="Poster" x={100} y={50} width={200} height={300} {...menu.context(onPress)} />
          <Menu items={[{ label: "Play" }]} {...menu.menu} />
        </Box2>
      );
    });
    const poster = root.find((n) => n.label === "Poster")!;
    expect(poster.contextMenu(20, 30)).toBe(true);
    await vi.advanceTimersByTimeAsync(0);
    expect(open()).toBe(true);
    expect(host.overlays[0]!.props.x).toBe(120);
    expect(host.overlays[0]!.props.y).toBe(88);
    host.keyDown("Escape");
    await vi.advanceTimersByTimeAsync(0);
    expect(open()).toBe(false);
    // A tap presses.
    poster.pointerDown(10, 10, { pointerType: "touch" });
    poster.pointerUp(10, 10);
    expect(onPress).toHaveBeenCalledOnce();
    // A long press opens the menu, without pressing.
    poster.pointerDown(10, 10, { pointerType: "touch" });
    await vi.advanceTimersByTimeAsync(500);
    poster.pointerUp(10, 10);
    expect(open()).toBe(true);
    expect(onPress).toHaveBeenCalledOnce();
    host.keyDown("Escape");
    await vi.advanceTimersByTimeAsync(0);
    // The Menu key opens it beside the node.
    poster.focus();
    host.keyDown("ContextMenu");
    await vi.advanceTimersByTimeAsync(0);
    expect(open()).toBe(true);
    expect(host.overlays[0]!.props.y).toBe(50 + 300 + 8);
  } finally {
    vi.useRealTimers();
  }
});

function Box2(props: { children: unknown }) {
  return <List>{props.children as never}</List>;
}

test("the menu flips above its anchor near the bottom of the stage", async () => {
  const { host } = await mount(() => {
    const menu = createMenuTrigger();
    return (
      <List>
        <Button label="Low" y={1000} height={60} autofocus {...menu.button} />
        <Menu items={[{ label: "A" }, { label: "B" }]} {...menu.menu} look={{ fontSize: 20, padding: 10 }} />
      </List>
    );
  });
  host.key("enter");
  await settle();
  const overlay = host.overlays[0]!;
  // Two items of 40, padding 10 each side: 100 high, above y=1000 with the 8px offset.
  expect(overlay.props.height).toBe(100);
  expect(overlay.props.y).toBe(1000 - 8 - 100);
});
