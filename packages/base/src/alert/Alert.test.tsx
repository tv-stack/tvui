import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { createSignal, flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Box } from "../host";
import { Alert, AlertAction } from "./Alert";

beforeEach(() => vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] }));
afterEach(() => vi.useRealTimers());

test("an alert shows its content and is spoken when it appears", async () => {
  const { root, host } = await mount(() => (
    <Alert label="Warning: Storage almost full." width={600} color="#262626ff">
      <Box width={10} height={10} />
    </Alert>
  ));
  expect(root.get("color")).toBe("#262626ff");
  expect(root.children).toHaveLength(1);
  expect(host.spoken).toEqual(["Warning: Storage almost full."]);
});

test("Back on an action closes it, with the reason; other keys do not", async () => {
  const onClose = vi.fn();
  const { roots, host } = await mount(() => (
    <Box>
      <Alert onClose={onClose}>
        <AlertAction autofocus label="Retry" />
      </Alert>
    </Box>
  ));
  await Promise.resolve();
  expect(host.focused()?.label).toBe("Retry");
  host.keyDown("ArrowLeft");
  expect(onClose).not.toHaveBeenCalled();
  host.keyDown("Back");
  expect(onClose).toHaveBeenCalledWith("back");
  expect(roots[0]!.children).toHaveLength(0);
});

test("dismissible={false} keeps it on Back; an action with closes closes it after its onPress", async () => {
  const onClose = vi.fn();
  const onPress = vi.fn();
  const { host } = await mount(() => (
    <Alert dismissible={false} onClose={onClose}>
      <AlertAction autofocus label="Undo" closes onPress={onPress} />
    </Alert>
  ));
  await Promise.resolve();
  expect(host.keyDown("Back")).toBe(false);
  expect(onClose).not.toHaveBeenCalled();
  host.key("enter");
  expect(onPress).toHaveBeenCalledOnce();
  expect(onClose).toHaveBeenCalledWith("action");
});

test("duration closes it, paused while an action has focus or the pointer", async () => {
  const onClose = vi.fn();
  const { root, host } = await mount(() => (
    <Box>
      <Alert duration={5000} onClose={onClose}>
        <AlertAction label="Undo" />
      </Alert>
    </Box>
  ));
  const action = root.children[0]!.children[0]!;
  vi.advanceTimersByTime(3000);
  action.focus();
  vi.advanceTimersByTime(10000);
  expect(onClose).not.toHaveBeenCalled();
  host.setFocused(null);
  action.hover({ x: 1, y: 1 });
  flush();
  vi.advanceTimersByTime(10000);
  expect(onClose).not.toHaveBeenCalled();
  action.hover(null);
  flush();
  vi.advanceTimersByTime(1999);
  expect(onClose).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1);
  expect(onClose).toHaveBeenCalledWith("timeout");
});

test("controlled: it closes through onOpenChange, and opening it again speaks again", async () => {
  const [open, setOpen] = createSignal(true);
  const onOpenChange = vi.fn((next: boolean) => setOpen(next));
  const { roots, host } = await mount(() => (
    <Box>
      <Alert open={open()} onOpenChange={onOpenChange} label="Saved">
        <AlertAction autofocus label="OK" closes />
      </Alert>
    </Box>
  ));
  await Promise.resolve();
  host.key("enter");
  expect(onOpenChange).toHaveBeenCalledWith(false);
  expect(roots[0]!.children).toHaveLength(0);
  setOpen(true);
  flush();
  expect(roots[0]!.children).toHaveLength(1);
  expect(host.spoken).toEqual(["Saved", "Saved"]);
});

test("an AlertAction outside an alert is a plain button", async () => {
  const onPress = vi.fn();
  const { root, host } = await mount(() => <AlertAction label="Go" closes onPress={onPress} />);
  root.press();
  expect(onPress).toHaveBeenCalledOnce();
  root.focus();
  expect(host.keyDown("Back")).toBe(false);
});
