import { expect, test } from "vitest";
import { createRoot } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Box, Focusable, Text, useAnnounce, useFocus, usePointer, useHost } from "./index";
import { ThemeProvider, type ThemeTokens } from "../theme";

test("useHost throws a clear message without an adapter", () => {
  createRoot(() => expect(() => useHost()).toThrow(/no adapter/));
});

test("Box and Text render through the adapter with their props", async () => {
  const { root } = await mount(() => (
    <Box direction="row" gap={8} color="#000000ff">
      <Text fontSize={30}>Hello {"world"}</Text>
    </Box>
  ));
  expect(root.kind).toBe("box");
  expect(root.get("direction")).toBe("row");
  const text = root.children[0]!;
  expect(text.kind).toBe("text");
  expect(text.text).toBe("Hello world");
  expect(text.props.fontSize).toBe(30);
});

test("announce, focus and pointer go to the adapter", async () => {
  let say!: ReturnType<typeof useAnnounce>;
  let focus!: ReturnType<typeof useFocus>;
  let target: unknown;
  const { host } = await mount(() => {
    say = useAnnounce();
    focus = useFocus();
    usePointer({ throttle: 50 });
    return <Box ref={(n: unknown) => (target = n)} />;
  });
  say("Loaded");
  expect(host.spoken).toEqual(["Loaded"]);
  expect(host.pointers).toEqual([{ throttle: 50 }]);
  expect(() => focus(target as object)).not.toThrow();
});

test("under a theme, a Focusable's style sheet gets the hover look unless it has its own", async () => {
  const theme = { colors: { mutedForeground: "#a3a3a3ff" }, focus: { ringWidth: 4, scale: 1 } } as unknown as ThemeTokens;
  const { root } = await mount(() => (
    <ThemeProvider theme={theme}>
      <Box>
        <Focusable label="A" style={{ color: "#000000ff", $focus: { border: { width: 4, color: "#3b82f6ff" } } }} />
        <Focusable label="B" style={{ $hover: { alpha: 0.8 } }} />
        <Focusable label="C" />
      </Box>
    </ThemeProvider>
  ));
  const [a, b, c] = root.children;
  expect(a!.props.style).toMatchObject({ color: "#000000ff", border: { width: 0 }, $hover: { border: { width: 2, color: "#a3a3a3ff" } } });
  expect(b!.props.style).toEqual({ $hover: { alpha: 0.8 } });
  expect(c!.props.style).toBeUndefined();
});
