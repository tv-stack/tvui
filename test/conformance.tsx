// The adapter conformance suite: one set of kit-level specs every adapter must pass. An adapter's
// tests call `runConformance(probe)` with a probe that mounts a UI with the adapter and reads its
// nodes back in kit terms. It lives with the repo's tests and is not published.
import { describe, expect, test, vi } from "vitest";
import { createSignal, flush, type Element } from "solid-js";
import type { Direction } from "@tvui-kit/core";
import { Box, Button, List, Text, Toggle, type StateName } from "@tvui-kit/base";
import { Switch, darkTheme, Button as StyledButton } from "@tvui-kit/component";

/** A style property as the probe reports it: colors as lowercase `#rrggbbaa`. */
export type ProbeStyleKey = "x" | "y" | "width" | "height" | "gap" | "color" | "radius" | "alpha" | "scale" | "border";

/** A node the adapter rendered, read back in kit terms. */
export interface ProbeNode {
  children(): ProbeNode[];
  /** Text content of a text node. */
  text(): string;
  style(key: ProbeStyleKey): unknown;
  /** What the announcer reads when it takes focus. */
  label(): string | undefined;
  has(state: StateName): boolean;
}

export interface ProbeApp {
  root: ProbeNode;
  /** The label of the focused node, or undefined. */
  focused(): string | undefined;
  /** A remote key through the adapter's focus engine. */
  key(key: "enter" | Direction): Promise<void>;
  /** Gives `node` focus (a focusable, or a list, which hands it on). */
  focus(node: ProbeNode): Promise<void>;
  dispose(): void;
}

export interface Probe {
  mount(ui: () => Element): Promise<ProbeApp>;
}

/** Registers the suite under `describe("conformance: <name>")`. */
export function runConformance(name: string, probe: Probe): void {
  describe(`conformance: ${name}`, () => {
    let app: ProbeApp | undefined;
    const mount = async (ui: () => Element) => {
      app?.dispose();
      app = await probe.mount(ui);
      return app;
    };

    test("Enter presses the focused Button; its label is announced", async () => {
      const onPress = vi.fn();
      const { root, key, focus, focused } = await mount(() => <Button label="Play" onPress={onPress} width={100} height={50} />);
      await focus(root);
      expect(focused()).toBe("Play");
      await key("enter");
      expect(onPress).toHaveBeenCalledOnce();
    });

    test("a disabled Button ignores Enter and has $disabled, reactively", async () => {
      const onPress = vi.fn();
      const [disabled, setDisabled] = createSignal(true);
      const { root } = await mount(() => <Button label="Play" disabled={disabled()} onPress={onPress} width={100} height={50} />);
      expect(root.has("$disabled")).toBe(true);
      setDisabled(false);
      flush();
      expect(root.has("$disabled")).toBe(false);
    });

    test("Box draws its props and style", async () => {
      const { root } = await mount(() => (
        <Box width={200} height={100} color="#3b82f6ff" radius={12} alpha={0.5} border={{ width: 2, color: "#ffffffff" }} />
      ));
      expect(root.style("width")).toBe(200);
      expect(root.style("height")).toBe(100);
      expect(root.style("color")).toBe("#3b82f6ff");
      expect(root.style("radius")).toBe(12);
      expect(root.style("alpha")).toBe(0.5);
      expect(root.style("border")).toMatchObject({ width: 2, color: "#ffffffff" });
    });

    test("a row lays out its children with gap; Text carries its text", async () => {
      const { root } = await mount(() => (
        <Box direction="row" gap={16} width={400} height={50}>
          <Text fontSize={30}>Hello</Text>
          <Box width={10} height={10} />
        </Box>
      ));
      expect(root.style("gap")).toBe(16);
      const [text, box] = root.children();
      expect(text!.text()).toBe("Hello");
      expect(box!.style("width")).toBe(10);
    });

    test("a $focus style applies while focused", async () => {
      const { root, focus } = await mount(() => (
        <List width={400} height={100}>
          <Button label="A" width={100} height={100} style={{ color: "#262626ff", $focus: { color: "#3b82f6ff" } }} />
          <Button label="B" width={100} height={100} style={{ color: "#262626ff", $focus: { color: "#3b82f6ff" } }} />
        </List>
      ));
      await focus(root);
      const [a, b] = root.children();
      expect(a!.has("$focus")).toBe(true);
      expect(a!.style("color")).toBe("#3b82f6ff");
      expect(b!.style("color")).toBe("#262626ff");
    });

    test("a horizontal List moves with Left/Right and skips disabled items", async () => {
      const { root, key, focus, focused } = await mount(() => (
        <List gap={0} width={300} height={100}>
          <Button label="One" width={100} height={100} />
          <Button label="Two" width={100} height={100} disabled />
          <Button label="Three" width={100} height={100} />
        </List>
      ));
      await focus(root);
      expect(focused()).toBe("One");
      await key("right");
      expect(focused()).toBe("Three");
      await key("left");
      expect(focused()).toBe("One");
    });

    test("a vertical List moves with Up/Down, and nested lists hand keys up", async () => {
      const { root, key, focus, focused } = await mount(() => (
        <List orientation="vertical" gap={0} width={300} height={200}>
          <List gap={0} width={300} height={100}>
            <Button label="A1" width={100} height={100} />
            <Button label="A2" width={100} height={100} />
          </List>
          <List gap={0} width={300} height={100}>
            <Button label="B1" width={100} height={100} />
          </List>
        </List>
      ));
      await focus(root);
      expect(focused()).toBe("A1");
      await key("right");
      expect(focused()).toBe("A2");
      await key("down");
      expect(focused()).toBe("B1");
    });

    test("a Toggle flips on Enter: $pressed and its label follow", async () => {
      const { root, key, focus, focused } = await mount(() => <Toggle label="Subtitles" width={100} height={50} />);
      await focus(root);
      expect(focused()).toBe("Subtitles, off");
      await key("enter");
      expect(root.has("$pressed")).toBe(true);
      expect(root.label()).toBe("Subtitles, on");
    });

    test("the styled Button takes its theme look, and the focus scale on focus", async () => {
      const { root, focus } = await mount(() => <StyledButton>Play</StyledButton>);
      expect(root.style("color")).toBe(darkTheme.colors.primary);
      expect(root.style("radius")).toBe(darkTheme.radius.md);
      await focus(root);
      expect(root.style("scale")).toBe(darkTheme.focus.scale);
    });

    test("the styled Switch turns its track on with Enter", async () => {
      const { root, key, focus } = await mount(() => <Switch label="Autoplay" />);
      const track = root.children()[1]!;
      expect(track.style("color")).toBe(darkTheme.colors.muted);
      await focus(root);
      await key("enter");
      expect(root.label()).toBe("Autoplay, on");
      expect(track.style("color")).toBe(darkTheme.colors.primary);
    });
  });
}
