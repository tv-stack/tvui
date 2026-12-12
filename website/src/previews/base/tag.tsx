// Live versions of the examples on docs/base/tag.
import { For, createSignal } from "solid-js";
import { Box, List, Tag, Text } from "@tvui-kit/base";
import { usePalette, type Palette } from "./look";

// A chosen chip ($pressed) turns to the text color, with text in the stage color on it.
const chip = (p: Palette) =>
  ({
    height: 56,
    padding: [0, 24],
    radius: 28,
    color: p.fill,
    direction: "row",
    align: "center",
    border: { width: 0, color: p.accent },
    $pressed: { color: p.text },
    $focus: { border: { width: 4, color: p.accent } },
  }) as const;

export const usage = () => {
  const p = usePalette();
  const [on, setOn] = createSignal<string[]>([]);
  return (
    <Box direction="column" gap={32}>
      <Box direction="row" gap={16}>
        <Tag style={{ ...chip(p), radius: 8 }}>
          <Text fontSize={30} color={p.text}>
            4K
          </Text>
        </Tag>
        <Tag style={{ ...chip(p), radius: 8, color: "#dc2626ff" }}>
          <Text fontSize={30} color={p.onAccent}>
            Live
          </Text>
        </Tag>
      </Box>
      <List autofocus gap={16}>
        <For each={["Drama", "Comedy", "Kids"]}>
          {(g) => (
            <Tag label={g} style={chip(p)} pressed={on().includes(g)} onPressedChange={(p) => setOn((l) => (p ? [...l, g] : l.filter((x) => x !== g)))}>
              <Text fontSize={30} color={on().includes(g) ? p.stage : p.text}>
                {g}
              </Text>
            </Tag>
          )}
        </For>
      </List>
    </Box>
  );
};

export const removable = () => {
  const p = usePalette();
  const [names, setNames] = createSignal(["Ada", "Grace", "Alan"]);
  return (
    <List autofocus gap={16}>
      <For each={names()}>
        {(n) => (
          <Tag label={n} style={chip(p)} onRemove={() => setNames((l) => l.filter((x) => x !== n))}>
            <Text fontSize={30} color={p.text}>{`${n}  ×`}</Text>
          </Tag>
        )}
      </For>
    </List>
  );
};
