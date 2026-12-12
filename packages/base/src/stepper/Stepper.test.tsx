import { expect, test, vi } from "vitest";
import { flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Stepper, type StepItem } from "./Stepper";

const steps: StepItem[] = [
  { label: "Account", description: "ada@example.com" },
  { label: "Plan" },
  { label: "Payment" },
  { label: "Done", icon: "★" },
];

test("shows progress: each step its number (or icon); lines join them, colored after a complete step", async () => {
  const { root } = await mount(() => <Stepper steps={steps} defaultCurrent={2} connectorColor="#404040ff" completeConnectorColor="#ffffffff" />);
  const kids = root.children;
  expect(kids).toHaveLength(7);
  expect(kids.filter((_, i) => i % 2 === 0).map((s) => s.children[0]!.children[0]!.text)).toEqual(["1", "2", "3", "★"]);
  expect(kids[1]!.get("color")).toBe("#ffffffff");
  expect(kids[5]!.get("color")).toBe("#404040ff");
  expect(kids[0]!.children[1]!.children.map((t) => t.text)).toEqual(["Account", "ada@example.com"]);
  expect(root.find((n) => n.kind === "focusable")).toBeUndefined();
});

test("interactive and linear: only reached steps are stops; OK goes back to one", async () => {
  const onCurrentChange = vi.fn();
  const { root, host } = await mount(() => <Stepper steps={steps} defaultCurrent={2} interactive onCurrentChange={onCurrentChange} autofocus />);
  expect(host.focused()?.label).toBe("Step 3 of 4, Payment, current");
  host.key("right");
  expect(host.focused()?.label).toBe("Step 3 of 4, Payment, current");
  host.key("left");
  expect(host.focused()?.label).toBe("Step 2 of 4, Plan, complete");
  host.key("enter");
  flush();
  expect(onCurrentChange).toHaveBeenLastCalledWith(1);
  expect(root.children[2]!.states.has("$pressed")).toBe(true);
  expect(root.children[4]!.focusable).toBe(false);
});

test("non-linear: any enabled step; an error step reads as such; vertical", async () => {
  const { root, host } = await mount(() => (
    <Stepper steps={[...steps.slice(0, 2), { label: "Payment", error: true }, { label: "Done", disabled: true }]} interactive linear={false} orientation="vertical" />
  ));
  expect(root.orientation).toBe("vertical");
  root.focus();
  host.key("down");
  host.key("down");
  expect(host.focused()?.label).toBe("Step 3 of 4, Payment, needs attention");
  expect(host.focused()?.children[0]!.children[0]!.text).toBe("!");
  expect(host.key("down")).toBe(false);
  expect(root.children[1]!.children[0]!.children[0]!.get("width")).toBe(2);
});
