import { describe, expect, test, vi } from "vitest";
import { flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Box, Button, Focusable, List, Text, useOverlay } from "../index";
import { Popover } from "./index";

const settle = async () => {
  for (let i = 0; i < 4; i++) {
    await Promise.resolve();
    flush();
  }
};

function Done() {
  const overlay = useOverlay();
  return <Button label="Done" width={100} height={50} onPress={() => overlay.close()} />;
}

describe("Popover", () => {
  test("opens below its trigger, takes focus, closes on Back and gives focus back", async () => {
    const onPlacement = vi.fn();
    const { root, host } = await mount(() => (
      <Box width={1920} height={1080}>
        <Box x={300} y={200}>
          <Popover
            width={400}
            onPlacement={onPlacement}
            trigger={(p) => <Button label="Filters" x={0} y={0} width={200} height={60} onPress={p.toggle} />}
          >
            <Done />
          </Popover>
        </Box>
      </Box>
    ));
    root.focus();
    host.key("enter");
    await settle();
    const layer = host.overlays[0]!;
    expect([layer.props.x, layer.props.y, layer.props.width]).toEqual([300, 272, 400]);
    expect(onPlacement).toHaveBeenCalledWith(expect.objectContaining({ side: "bottom" }));
    expect(host.focused()?.label).toBe("Done");
    host.keyDown("Back");
    await settle();
    expect(host.overlays).toHaveLength(0);
    expect(host.focused()?.label).toBe("Filters");
  });

  test("a press outside closes it; the trigger's press right behind it does not reopen it", async () => {
    const { root, host } = await mount(() => (
      <Box>
        <Popover width={400} trigger={(p) => <Button label="Filters" width={200} height={60} onPress={p.toggle} />}>
          <Done />
        </Popover>
      </Box>
    ));
    const trigger = root.find((n) => n.label === "Filters")!;
    trigger.click();
    await settle();
    expect(host.overlays).toHaveLength(1);
    trigger.click();
    await settle();
    expect(host.overlays).toHaveLength(0);
  });

  test("openAt places it at a point, as for a right click; without focusables it takes focus itself", async () => {
    const { root, host } = await mount(() => (
      <Popover
        width={300}
        height={100}
        trigger={(p) => <Focusable label="Poster" width={200} height={300} onContextMenu={(e) => (p.openAt(e.x, e.y), true)} />}
      >
        <Text>Info only</Text>
      </Popover>
    ));
    root.find((n) => n.label === "Poster")!.contextMenu(50, 60);
    await settle();
    const layer = host.overlays[0]!;
    expect([layer.props.x, layer.props.y]).toEqual([50, 72]);
    expect(host.focused()?.kind).toBe("scope");
    host.keyDown("Escape");
    await settle();
    expect(host.overlays).toHaveLength(0);
  });

  test("flips above when there is no room below, and keeps the arrows in", async () => {
    const { root, host } = await mount(() => (
      <Box>
        <Box x={100} y={950}>
          <Popover width={400} height={300} trigger={(p) => <Button label="More" width={200} height={60} onPress={p.open} />}>
            <List>
              <Button label="A" width={100} height={50} />
              <Button label="B" width={100} height={50} />
            </List>
          </Popover>
        </Box>
      </Box>
    ));
    root.focus();
    host.key("enter");
    await settle();
    expect(host.overlays[0]!.props.y).toBe(950 - 12 - 300);
    host.key("right");
    host.key("right");
    host.key("down");
    expect(host.focused()?.label).toBe("B");
  });
});
