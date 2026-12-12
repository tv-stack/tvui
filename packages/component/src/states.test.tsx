import { expect, test } from "vitest";
import type { Element } from "solid-js";
import { mount } from "@tvui-kit/adapter-test";
import { Button, Checkbox, Skeleton, Switch } from ".";

// Leaving a state restores each key it set from the base style; a key without a base value is
// written back as undefined, which leaves the state's look (a focus ring, a scale) behind.
test.each<[string, () => Element]>([
  ["Button", () => <Button>Play</Button>],
  ["Switch", () => <Switch label="Autoplay" />],
  ["Checkbox", () => <Checkbox label="Remember me" />],
  ["Skeleton", () => <Skeleton focusable width={100} height={100} />],
])("%s gives every key its states set a base value", async (_, render) => {
  const { root } = await mount(render);
  const style = root.props.style as Record<string, unknown>;
  const stateKeys = Object.keys(style)
    .filter((k) => k.startsWith("$"))
    .flatMap((state) => Object.keys(style[state] as object));
  expect(stateKeys.filter((k) => style[k] === undefined)).toEqual([]);
});
