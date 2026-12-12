import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Box, Button, List } from "../index";
import { Tooltip } from "./index";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const advance = async (ms: number) => {
  await vi.advanceTimersByTimeAsync(ms);
  flush();
};

test("shows after focus rests on the trigger, above it; goes when focus leaves", async () => {
  const { root, host } = await mount(() => (
    <Box width={1920} height={1080}>
      <List x={800} y={500}>
        <Tooltip content="Search" width={200} height={40}>
          <Button label="Search button" width={80} height={80} />
        </Tooltip>
        <Tooltip content="Settings" width={200} height={40}>
          <Button label="Settings button" width={80} height={80} />
        </Tooltip>
        <Button label="Plain" width={80} height={80} />
      </List>
    </Box>
  ));
  root.focus();
  await advance(400);
  expect(host.overlays).toHaveLength(0);
  await advance(200);
  expect(host.overlays).toHaveLength(1);
  const tip = host.overlays[0]!;
  expect(tip.props.inert).toBe(true);
  expect([tip.props.x, tip.props.y]).toEqual([800 + 40 - 100, 500 - 12 - 40]);
  expect(host.spoken).toContain("Search");
  // The next trigger's shows at once, while the first one's has just closed.
  host.key("right");
  await advance(200);
  expect(host.overlays).toHaveLength(1);
  expect(host.spoken.at(-1)).toBe("Settings");
  host.key("right");
  await advance(200);
  expect(host.overlays).toHaveLength(0);
});

test("Back hides it and is consumed; a disabled tooltip never shows", async () => {
  const { root, host } = await mount(() => (
    <List>
      <Tooltip content="Help" width={200} height={40}>
        <Button label="Help" width={80} height={80} />
      </Tooltip>
      <Tooltip content="Off" disabled width={200} height={40}>
        <Button label="Off" width={80} height={80} />
      </Tooltip>
    </List>
  ));
  root.focus();
  await advance(600);
  expect(host.overlays).toHaveLength(1);
  expect(host.keyDown("Back")).toBe(true);
  expect(host.overlays).toHaveLength(0);
  expect(host.keyDown("Back")).toBe(false);
  host.key("right");
  await advance(1000);
  expect(host.overlays).toHaveLength(0);
});
