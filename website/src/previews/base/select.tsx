// Live versions of the examples on docs/base/select.
import { Box, Select, Text } from "@tvui-kit/base";
import { selectSearch } from "@tvui-kit/base/select/search";
import { look } from "./look";

export const usage = () => (
  <Select autofocus label="Quality" items={["Auto", "1080p", "720p", "480p"]} defaultValue="Auto" width={360} height={64} look={{ fontSize: 30 }} />
);

export const search = () => (
  <Select
    autofocus
    label="Country"
    placeholder="Choose a country"
    items={["Canada", "Chile", "China", "Denmark", "Egypt", "Finland", "France", "Japan", "Vietnam"]}
    search={selectSearch()}
    width={420}
    maxVisible={5}
  />
);

export const styled = () => (
  <Select
    autofocus
    label="Speed"
    items={["0.5x", "1x", "1.5x", "2x"]}
    defaultValue="1x"
    width={300}
    height={64}
    style={{ ...look, justify: "space-between", padding: [0, 24] }}
    look={{ fontSize: 28, menuColor: "#171717ff", focusColor: "#a855f7ff", radius: 20, itemHeight: 60 }}
  />
);

export const custom = () => (
  <Select
    autofocus
    label="Rating"
    items={["G", "PG", "PG-13", "R"].map((r) => ({ value: r, label: r }))}
    defaultValue="PG"
    width={300}
    height={64}
    chevron={false}
    renderValue={(option) => (
      <Box direction="row" gap={12} align="center">
        <Text fontSize={22} color="#a3a3a3ff">
          Max
        </Text>
        <Text fontSize={30}>{option?.label ?? "-"}</Text>
      </Box>
    )}
    renderItem={(option, state) => (
      <Box direction="row" gap={12} align="center">
        <Box width={10} height={10} radius={5} color={state.selected ? "#22c55eff" : "#00000000"} />
        <Text fontSize={28} color={state.focused ? "#ffffffff" : "#d4d4d4ff"}>
          {option.label}
        </Text>
      </Box>
    )}
  />
);
