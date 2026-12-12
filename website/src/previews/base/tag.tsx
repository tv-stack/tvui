// Live versions of the examples on docs/base/tag.
import { For, createSignal } from "solid-js";
import { Box, List, Tag, Text } from "@tvui-kit/base";

const chip = {
  height: 56,
  padding: [0, 24],
  radius: 28,
  color: "#262626ff",
  direction: "row",
  align: "center",
  border: { width: 0, color: "#3b82f6ff" },
  $pressed: { color: "#fafafaff" },
  $focus: { border: { width: 4, color: "#3b82f6ff" } },
} as const;

export const usage = () => {
  const [on, setOn] = createSignal<string[]>([]);
  return (
    <Box direction="column" gap={32}>
      <Box direction="row" gap={16}>
        <Tag style={{ ...chip, radius: 8 }}>
          <Text fontSize={30} color="#fafafaff">4K</Text>
        </Tag>
        <Tag style={{ ...chip, radius: 8, color: "#dc2626ff" }}>
          <Text fontSize={30} color="#fafafaff">Live</Text>
        </Tag>
      </Box>
      <List autofocus gap={16}>
        <For each={["Drama", "Comedy", "Kids"]}>
          {(g) => (
            <Tag label={g} style={chip} pressed={on().includes(g)} onPressedChange={(p) => setOn((l) => (p ? [...l, g] : l.filter((x) => x !== g)))}>
              <Text fontSize={30} color={on().includes(g) ? "#171717ff" : "#fafafaff"}>{g}</Text>
            </Tag>
          )}
        </For>
      </List>
    </Box>
  );
};

export const removable = () => {
  const [names, setNames] = createSignal(["Ada", "Grace", "Alan"]);
  return (
    <List autofocus gap={16}>
      <For each={names()}>
        {(n) => (
          <Tag label={n} style={chip} onRemove={() => setNames((l) => l.filter((x) => x !== n))}>
            <Text fontSize={30} color="#fafafaff">{`${n}  ×`}</Text>
          </Tag>
        )}
      </For>
    </List>
  );
};
