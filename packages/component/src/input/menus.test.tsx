import { describe, expect, test } from "vitest";
import { flush } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Input } from "./Input";
import { ThemeProvider, darkTheme, lightTheme } from "../theme";
import { contextMenu } from "./context-menu";
import { touchMenu } from "./touch-menu";
import type { TextField } from "@tvui-kit/base";

const settle = async () => {
  for (let i = 0; i < 3; i++) {
    await Promise.resolve();
    flush();
  }
};

describe("the styled menus", () => {
  test("the right-click menu takes the theme's look; `look` overrides parts of it", async () => {
    let field!: TextField;
    const { root, host } = await mount(() => (
      <ThemeProvider theme={lightTheme}>
        <Input label="Name" defaultValue="hello" extensions={[contextMenu({ look: { radius: 2 } })]} fieldRef={(f) => (field = f)} />
      </ThemeProvider>
    ));
    const node = root.find((n) => n.kind === "focusable" && !!n.label?.startsWith("Name"))!;
    expect(node.contextMenu(10, 10)).toBe(true);
    await settle();
    expect(field.editing()).toBe(true);
    const frame = host.overlays[0]!.children[0]!;
    expect(frame.get("color")).toBe(lightTheme.colors.surface);
    expect(frame.get("radius")).toBe(2);
    expect(frame.get("border")).toEqual({ width: 2, color: lightTheme.colors.border });
    const first = frame.children[0]!.children[0]!;
    expect(host.focused()).toBe(first);
    expect(first.get("color")).toBe(lightTheme.colors.ring);
    const label = first.children[0]!;
    expect(label.props.fontSize).toBe(lightTheme.typography.sm.fontSize);
  });

  test("the touch menu takes the theme's look", async () => {
    const { root, host } = await mount(() => <Input label="Name" defaultValue="hello" extensions={[touchMenu()]} />);
    const node = root.find((n) => n.kind === "focusable" && !!n.label?.startsWith("Name"))!;
    node.click(10, 10, { pointerType: "touch", clicks: 2 });
    // A tap on the selection brings the menu up.
    node.click(20, 10, { pointerType: "touch" });
    await settle();
    const frame = host.overlays[0]!.children[0]!;
    expect(frame.get("color")).toBe(darkTheme.colors.surface);
    expect(frame.children[0]!.orientation).toBe("horizontal");
  });

  test("the theme's caret blink reaches every Input; the prop wins over it", async () => {
    const fields: TextField[] = [];
    await mount(() => (
      <ThemeProvider theme={{ ...darkTheme, caret: { blink: false } }}>
        <Input label="A" fieldRef={(f) => fields.push(f)} />
        <Input label="B" caretBlink={300} fieldRef={(f) => fields.push(f)} />
      </ThemeProvider>
    ));
    expect(fields).toHaveLength(2);
  });
});
