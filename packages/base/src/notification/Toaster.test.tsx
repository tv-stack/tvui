import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Box, Button, Text } from "../index";
import { Toaster, createToaster, type Toast, type ToastControl } from "./index";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const advance = async (ms: number) => {
  await vi.advanceTimersByTimeAsync(ms);
  flush();
};

const render = (t: Toast, c: ToastControl) => (
  <Box direction="column" height={100}>
    <Text>{t.message ?? ""}</Text>
    {t.action && <Button label={t.action.label} width={100} height={40} onPress={c.act} />}
    <Button label="Close" width={40} height={40} onPress={c.dismiss} />
  </Box>
);

describe("Toaster", () => {
  test("shows, announces and times out; errors interrupt", async () => {
    const toaster = createToaster({ duration: 3000 });
    const onDismiss = vi.fn();
    const { host } = await mount(() => (
      <Box>
        <Button label="App" width={100} height={50} autofocus />
        <Toaster toaster={toaster} render={render} />
      </Box>
    ));
    toaster.success("Saved", { onDismiss });
    flush();
    expect(host.overlays).toHaveLength(1);
    expect(host.spoken).toEqual(["Saved"]);
    toaster.error("Upload failed", { title: "Network" });
    flush();
    expect(host.spoken.at(-1)).toBe("Error, Network, Upload failed");
    await advance(3100);
    expect(onDismiss).toHaveBeenCalledWith("timeout");
    expect(toaster.toasts()).toHaveLength(0);
    expect(host.focused()?.label).toBe("App");
  });

  test("at most `max` per placement, the rest wait; placements stack apart", async () => {
    const toaster = createToaster({ max: 2, duration: false });
    const { host } = await mount(() => (
      <Box>
        <Toaster toaster={toaster} render={render} />
      </Box>
    ));
    for (const m of ["a", "b", "c"]) toaster.show(m);
    toaster.show({ message: "d", placement: "bottom-center" });
    flush();
    expect(host.overlays).toHaveLength(2);
    const top = host.overlays[0]!.children[0]!;
    expect(top.children).toHaveLength(2);
    expect(host.overlays[1]!.props.x).toBe((1920 - 560) / 2);
    toaster.dismiss(toaster.toasts()[0]!.id);
    flush();
    expect(host.overlays[0]!.children[0]!.children).toHaveLength(2);
    toaster.dismiss();
    flush();
    expect(host.overlays).toHaveLength(0);
  });

  test("the same id updates in place; focus inside pauses the clock; Back closes and gives focus back", async () => {
    const toaster = createToaster({ duration: 2000 });
    const onRetry = vi.fn();
    const { host } = await mount(() => (
      <Box>
        <Button label="App" width={100} height={50} autofocus />
        <Toaster toaster={toaster} render={render} />
      </Box>
    ));
    await advance(0);
    toaster.show({ id: "up", message: "Uploading", progress: 0.2 });
    toaster.show({ id: "up", message: "Upload failed", type: "error", focus: true, action: { label: "Retry", onPress: onRetry } });
    flush();
    await advance(0);
    expect(toaster.toasts()).toHaveLength(1);
    expect(host.focused()?.label).toBe("Retry");
    await advance(5000);
    expect(toaster.toasts()).toHaveLength(1);
    host.keyDown("Back");
    await advance(0);
    expect(toaster.toasts()).toHaveLength(0);
    expect(host.focused()?.label).toBe("App");
  });

  test("an action runs and closes the toast; update changes it", async () => {
    const toaster = createToaster({ duration: false });
    const onUndo = vi.fn();
    const { host } = await mount(() => (
      <Box>
        <Toaster toaster={toaster} render={render} />
      </Box>
    ));
    const id = toaster.show({ message: "Deleted", action: { label: "Undo", onPress: onUndo } });
    toaster.update(id, { message: "Deleted 2 items" });
    flush();
    const box = host.overlays[0]!.children[0]!.children[0]!.children[0]!;
    expect(box.children[0]!.text).toBe("Deleted 2 items");
    box.children[1]!.click();
    expect(onUndo).toHaveBeenCalledOnce();
    expect(toaster.toasts()).toHaveLength(0);
  });
});
