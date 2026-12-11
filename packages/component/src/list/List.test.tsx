import { expect, test } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { Button } from "../button";
import { darkTheme } from "../theme";
import { List, VirtualList } from "./List";

test("uses the theme's spacing and keeps an explicit gap", async () => {
  const { root: themed } = await mount(() => (
    <List>
      <Button>One</Button>
    </List>
  ));
  expect(themed.get("gap")).toBe(darkTheme.spacing.md);
  expect(themed.orientation).toBe("horizontal");
  const { root: custom } = await mount(() => (
    <List orientation="vertical" gap={4}>
      <Button>One</Button>
    </List>
  ));
  expect(custom.get("gap")).toBe(4);
  expect(custom.orientation).toBe("vertical");
});

test("VirtualList uses the theme's spacing too", async () => {
  const { root } = await mount(() => (
    <VirtualList each={["a"]} displaySize={3}>
      {(item) => <Button>{item()}</Button>}
    </VirtualList>
  ));
  expect(root.get("gap")).toBe(darkTheme.spacing.md);
});
