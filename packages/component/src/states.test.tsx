import { expect, test } from "vitest";
import { createRoot } from "solid-js";
import type { ElementNode } from "@solidtv/solid";
import { Button, Checkbox, Switch } from ".";

// Leaving a state restores each key it set from the base style; a key without a base value is
// written back as undefined, which leaves the state's look (a focus ring, a scale) behind.
test.each([
  ["Button", () => <Button>Play</Button>],
  ["Switch", () => <Switch label="Autoplay" />],
  ["Checkbox", () => <Checkbox label="Remember me" />],
])("%s gives every key its states set a base value", (_, render) => {
  const style = (createRoot(render) as unknown as ElementNode).style as Record<string, unknown>;
  const stateKeys = Object.keys(style)
    .filter((k) => k.startsWith("$"))
    .flatMap((state) => Object.keys(style[state] as object));
  expect(stateKeys.filter((k) => style[k] === undefined)).toEqual([]);
});
