import { expect, test } from "vitest";
import { createRoot } from "solid-js";
import { View, type ElementNode } from "@solidtv/solid";
import { List } from "./List";

const items = () => [<View width={10} height={10} />, <View width={10} height={10} />];

test("horizontal list is a Row: Left/Right navigate, gap and selected pass through", () => {
  const el = createRoot(() => <List gap={12} selected={1}>{items()}</List>) as unknown as ElementNode;
  expect(typeof el.onRight).toBe("function");
  expect(el.onDown).toBeUndefined();
  expect(el.gap).toBe(12);
  expect(el.selected).toBe(1);
});

test("vertical list is a Column: Up/Down navigate", () => {
  const el = createRoot(() => <List orientation="vertical">{items()}</List>) as unknown as ElementNode;
  expect(typeof el.onDown).toBe("function");
  expect(el.onRight).toBeUndefined();
  expect(el.flexDirection).toBe("column");
});
