import { expect, test } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { darkTheme } from "../theme";
import { Spinner } from "./Spinner";

test("a spinner in the foreground color, its label beside it", async () => {
  const { root, host } = await mount(() => <Spinner label="Loading channels" speak />);
  expect(root.get("direction")).toBe("row");
  const [spinner, label] = root.children;
  const ring = spinner!.children[0]!;
  expect(ring.get("width")).toBe(48);
  expect(ring.children[0]!.children[0]!.get("color")).toBe(darkTheme.colors.foreground);
  expect(label!.text).toBe("Loading channels");
  expect(host.spoken).toEqual(["Loading channels"]);
});

test("label below, or announced only; sizes", async () => {
  const below = await mount(() => <Spinner size="lg" label="Loading" labelPlacement="bottom" />);
  expect(below.root.get("direction")).toBe("column");
  expect(below.root.children[0]!.children[0]!.get("width")).toBe(80);
  const hidden = await mount(() => <Spinner size={20} label="Loading" labelPlacement="none" color="#ff0000ff" />);
  expect(hidden.root.children).toHaveLength(1);
  expect(hidden.root.children[0]!.children[0]!.children[0]!.children[0]!.get("color")).toBe("#ff0000ff");
});
