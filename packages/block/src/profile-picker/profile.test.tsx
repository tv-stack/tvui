import { expect, test, vi } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { ProfilePicker, initials } from ".";

test("initials", () => {
  expect(initials("Sam Rivera")).toBe("SR");
  expect(initials("kai")).toBe("K");
  expect(initials("  Ana  Maria Lopez ")).toBe("AM");
});

test("starts on the selected profile; Enter picks; the Add tile is last", async () => {
  const onSelect = vi.fn();
  const onAdd = vi.fn();
  const profiles = [
    { id: "a", name: "Alex" },
    { id: "b", name: "Bea", note: "Kids" },
  ];
  const { host } = await mount(() => <ProfilePicker profiles={profiles} selected="b" onSelect={onSelect} onAdd={onAdd} />);
  await Promise.resolve();
  expect(host.focused()!.label).toBe("Bea, Kids");
  host.key("enter");
  expect(onSelect).toHaveBeenCalledWith(profiles[1]);
  host.key("right");
  expect(host.focused()!.label).toBe("Add profile");
  host.key("enter");
  expect(onAdd).toHaveBeenCalledOnce();
});
