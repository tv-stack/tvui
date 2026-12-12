import { expect, test } from "vitest";
import { mount, type TestNode } from "@tvui-kit/adapter-test";
import { Label } from "./Label";

// Each line is a row; each piece a text, or a box around one when highlighted with a background.
const lines = (root: TestNode) => root.children.map((line) => line.children.map((p) => (p.kind === "text" ? p.text : `[${p.children[0]!.text}]`)));

test("text, required mark and secondary text in their colors", async () => {
  const { root } = await mount(() => (
    <Label required secondary="(optional)" textColor="#ffffffff" requiredColor="#ff0000ff" secondaryColor="#999999ff">
      Email
    </Label>
  ));
  expect(lines(root)).toEqual([["Email", "*", " (optional)"]]);
  const [text, mark, secondary] = root.children[0]!.children;
  expect([text!.props.color, mark!.props.color, secondary!.props.color]).toEqual(["#ffffffff", "#ff0000ff", "#999999ff"]);
});

test("highlights every match, or a prefix; with a background", async () => {
  const { root } = await mount(() => (
    <Label highlight="hello" highlightBackground="#3b82f6aa">
      Hello World hello
    </Label>
  ));
  expect(lines(root)).toEqual([["[Hello]", " World ", "[hello]"]]);
  const { root: prefix } = await mount(() => (
    <Label highlight="World" highlightPrefix highlightColor="#ffff00ff">
      World World
    </Label>
  ));
  expect(lines(prefix)).toEqual([["World", " World"]]);
  expect(prefix.children[0]!.children[0]!.props.color).toBe("#ffff00ff");
});

test("wraps at width, aligns lines, cuts at maxLines with an ellipsis", async () => {
  // fontSize 20: 10 px a character in the test adapter.
  const { root } = await mount(() => (
    <Label width={100} fontSize={20} align="center" maxLines={2}>
      The quick brown fox jumps over
    </Label>
  ));
  expect(lines(root)).toEqual([["The quick "], ["brown fox…"]]);
  expect(root.children[0]!.get("justify")).toBe("center");
  expect(root.children[0]!.get("height")).toBe(27);
});

test("masked: the text hidden, the secondary text kept, no highlight", async () => {
  const { root } = await mount(() => (
    <Label masked secondary="USD" highlight="9">
      9,182.50
    </Label>
  ));
  expect(lines(root)).toEqual([["••••••••", " USD"]]);
});

test("one line per newline without a width", async () => {
  const { root } = await mount(() => <Label>{"Line one\nLine two"}</Label>);
  expect(lines(root)).toEqual([["Line one"], ["Line two"]]);
});
