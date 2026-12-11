import { expect, test } from "vitest";
import { createRoot } from "solid-js";
import { View, type ElementNode } from "@solidtv/solid";
import { darkTheme } from "../theme";
import { List } from "./List";

const items = () => [<View width={10} height={10} />, <View width={10} height={10} />];

test("uses the theme's spacing and keeps an explicit gap", () => {
  const themed = createRoot(() => <List>{items()}</List>) as unknown as ElementNode;
  expect(themed.gap).toBe(darkTheme.spacing.md);
  expect(typeof themed.onRight).toBe("function");
  const custom = createRoot(() => <List orientation="vertical" gap={4}>{items()}</List>) as unknown as ElementNode;
  expect(custom.gap).toBe(4);
  expect(typeof custom.onDown).toBe("function");
});
