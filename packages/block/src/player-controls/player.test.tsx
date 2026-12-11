import { expect, test, vi } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { PlayerControls, formatTime } from ".";

test("formatTime", () => {
  expect(formatTime(0)).toBe("0:00");
  expect(formatTime(65.7)).toBe("1:05");
  expect(formatTime(3723)).toBe("1:02:03");
  expect(formatTime(-4)).toBe("0:00");
});

test("Play/Pause has focus first; the skip buttons and the timeline seek, clamped; Back leaves", async () => {
  const onPlayPause = vi.fn();
  const onSeek = vi.fn();
  const onBack = vi.fn();
  const onActivity = vi.fn();
  const { root, host } = await mount(() => (
    <PlayerControls title="Harbor Lights" subtitle="S1 · E2" playing position={5} duration={600} onPlayPause={onPlayPause} onSeek={onSeek} onBack={onBack} onActivity={onActivity} />
  ));
  await Promise.resolve();
  expect(host.focused()!.label).toBe("Pause");
  host.key("enter");
  expect(onPlayPause).toHaveBeenCalledOnce();
  host.key("left");
  host.key("enter");
  expect(onSeek).toHaveBeenLastCalledWith(0);
  host.key("up");
  expect(host.focused()!.label).toBe("Timeline, 0:05 of 10:00");
  host.keyDown("ArrowRight");
  expect(onSeek).toHaveBeenLastCalledWith(15);
  host.keyDown("Back");
  expect(onBack).toHaveBeenCalledOnce();
  expect(onActivity).toHaveBeenCalled();
  const texts = [...root.walk()].filter((n) => n.kind === "text").map((n) => n.text);
  expect(texts).toContain("-9:55");
});

test("visible={false} fades the overlay out but keeps it mounted", async () => {
  const { root } = await mount(() => <PlayerControls title="T" playing={false} position={0} duration={10} visible={false} />);
  expect(root.get("alpha")).toBe(0);
});

test("pointerSeek (opt-in): a press seeks to the point, a drag scrubs, the release seeks once more", async () => {
  const { pointerSeek } = await import("./pointer-seek");
  const onSeek = vi.fn();
  const onPlayPause = vi.fn();
  const { root } = await mount(() => (
    <PlayerControls title="T" playing position={0} duration={100} width={1064} onSeek={onSeek} onPlayPause={onPlayPause} timelineExtensions={[pointerSeek()]} />
  ));
  const timeline = root.find((n) => n.kind === "focusable" && n.label?.startsWith("Timeline") === true)!;
  // The timeline is the width less the theme's insets on both sides: 1064 - 2 × 64 = 936.
  expect(timeline.pointerDown(468, 10)).toBe(true);
  expect(onSeek).toHaveBeenLastCalledWith(50);
  timeline.pointerMove(936, 10);
  expect(onSeek).toHaveBeenLastCalledWith(100);
  timeline.pointerUp(2000, 10);
  expect(onSeek).toHaveBeenLastCalledWith(100);
  expect(onPlayPause).not.toHaveBeenCalled();
});

test("without the extension the timeline takes no pointer press", async () => {
  const { root } = await mount(() => <PlayerControls title="T" playing position={0} duration={100} />);
  const timeline = root.find((n) => n.kind === "focusable" && n.label?.startsWith("Timeline") === true)!;
  expect(timeline.props.onPointerDown).toBeUndefined();
});
