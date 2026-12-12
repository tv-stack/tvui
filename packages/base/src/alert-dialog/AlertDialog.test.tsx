import { expect, test, vi } from "vitest";
import { flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Button, List } from "../index";
import { AlertDialog } from "./index";

const settle = async () => {
  for (let i = 0; i < 4; i++) {
    await Promise.resolve();
    flush();
  }
};

test("an AlertDialog ignores a press outside, interrupts the announcer, and cancels on Back", async () => {
  const onOpenChange = vi.fn();
  const { host } = await mount(() => (
    <AlertDialog defaultOpen title="Delete profile?" description="This cannot be undone." width={600} onOpenChange={onOpenChange}>
      <List>
        <Button label="Cancel" width={100} height={50} />
        <Button label="Delete" width={100} height={50} />
      </List>
    </AlertDialog>
  ));
  await settle();
  expect(host.focused()?.label).toBe("Cancel");
  expect(host.spoken).toEqual(["Delete profile?, This cannot be undone."]);
  host.pressOutside();
  expect(onOpenChange).not.toHaveBeenCalled();
  host.keyDown("Back");
  expect(onOpenChange).toHaveBeenCalledWith(false, "back");
});
