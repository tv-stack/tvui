import { expect, test, vi } from "vitest";
import { mount, type TestNode } from "@tvui-kit/adapter-test";
import { OtpInput, type OtpInputProps } from "./OtpInput";

const chars = (root: TestNode) => root.children.map((cell) => cell.children.find((n) => n.kind === "text")?.text ?? "");

async function setup(props: Partial<OtpInputProps> = {}) {
  const mounted = await mount(() => <OtpInput autofocus label="Code" length={4} {...props} />);
  await Promise.resolve();
  return mounted;
}

test("typing fills the cells and moves on; the last one calls onComplete; Backspace goes back", async () => {
  const onValueChange = vi.fn();
  const onComplete = vi.fn();
  const { root, host } = await setup({ onValueChange, onComplete });
  expect(host.focused()).toBe(root);
  expect(root.label).toBe("Code, one-time code, 4 characters");
  host.type("1a2");
  expect(onValueChange).toHaveBeenLastCalledWith("12");
  expect(chars(root)).toEqual(["1", "2", "", ""]);
  // The active cell has the active border and, empty, the caret.
  expect(root.children[2]!.get("border")).toEqual({
    width: 3,
    color: "#3b82f6ff",
  });
  expect(root.children[2]!.children[0]!.kind).toBe("box");
  host.type("３4");
  expect(onComplete).toHaveBeenCalledWith("1234");
  expect(root.label).toBe("Code, one-time code, 4 of 4 entered, 1 2 3 4");
  host.keyDown("Backspace");
  expect(onValueChange).toHaveBeenLastCalledWith("123");
  host.keyDown("Backspace");
  expect(onValueChange).toHaveBeenLastCalledWith("12");
  host.type("99");
  expect(onComplete).toHaveBeenLastCalledWith("1299");
});

test("Left and Right move the caret inside the code and let focus go at the ends; typing replaces", async () => {
  const onValueChange = vi.fn();
  const { host } = await setup({ defaultValue: "123", onValueChange });
  // Focus puts the caret in the first empty cell.
  expect(host.key("right")).toBe(false);
  expect(host.key("left")).toBe(true);
  host.key("left");
  host.type("7");
  expect(onValueChange).toHaveBeenLastCalledWith("173");
  host.keyDown("Home");
  host.keyDown("Delete");
  expect(onValueChange).toHaveBeenLastCalledWith("73");
  expect(host.key("left")).toBe(false);
});

test("OK opens the platform keyboard with digits; its input and a paste fill the cells", async () => {
  const onComplete = vi.fn();
  const { host, root } = await setup({ onComplete, masked: true });
  host.key("enter");
  const entry = host.textInput!;
  expect(entry.session.inputMode).toBe("numeric");
  expect(entry.masked).toBe(true);
  entry.input("12");
  expect(chars(root)).toEqual(["•", "•", "", ""]);
  expect(root.label).toBe("Code, one-time code, 2 of 4 entered");
  entry.paste("3-4-5");
  expect(onComplete).toHaveBeenCalledWith("1234");
  host.keyDown("Back");
  expect(entry.open).toBe(false);
});

test("a click picks a cell; clearOnFocus empties it; groups and the separator space the cells", async () => {
  const { root, host } = await mount(() => (
    <OtpInput label="Code" length={6} groups={3} defaultValue="123456" clearOnFocus look={{ cellWidth: 50, gap: 10, separator: "-" }} />
  ));
  expect(root.children.slice(0, 6).map((c) => c.get("x"))).toEqual([0, 60, 120, 200, 260, 320]);
  expect(root.get("width")).toBe(370);
  expect(root.children[6]!.children[0]!.text).toBe("-");
  root.focus();
  await Promise.resolve();
  expect(chars(root).slice(0, 6)).toEqual(["", "", "", "", "", ""]);
  host.type("12");
  root.click(280, 10);
  // The caret goes no further than the first empty cell.
  host.type("9");
  expect(chars(root).slice(0, 3)).toEqual(["1", "2", "9"]);
});

test("disabled and readOnly", async () => {
  const onValueChange = vi.fn();
  const { root, host } = await setup({
    readOnly: true,
    defaultValue: "12",
    onValueChange,
  });
  host.type("3");
  host.keyDown("Backspace");
  host.key("enter");
  expect(onValueChange).not.toHaveBeenCalled();
  expect(host.textInput).toBeUndefined();
  const disabled = await mount(() => <OtpInput label="Code" disabled />);
  expect(disabled.root.disabled).toBe(true);
  expect(disabled.root.label).toBe("Code, one-time code, 6 characters, dimmed");
  expect(root.label).toBe("Code, one-time code, 2 of 4 entered, 1 2");
});
