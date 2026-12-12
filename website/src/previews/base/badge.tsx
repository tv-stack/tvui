// Live versions of the examples on docs/base/badge.
import { createSignal } from "solid-js";
import { Badge, Box, Button, List, Text } from "@tvui-kit/base";
import { useLook, usePalette } from "./look";

export const usage = () => {
  const p = usePalette();
  const look = useLook(p);
  const [count, setCount] = createSignal(3);
  return (
    <Box direction="column" gap={48}>
      <Box direction="row" gap={64}>
        <Badge count={count()} color="#dc2626ff" textColor={p.onAccent} border={{ width: 3, color: p.stage }} motion={{ duration: 200 }}>
          <Box width={96} height={96} radius={16} color={p.line} />
        </Badge>
        <Badge dot color="#22c55eff" placement="bottom-end" offset={[-12, -12]} dotSize={24}>
          <Box width={96} height={96} radius={48} color={p.line} />
        </Badge>
        <Badge content="NEW" size={36} color={p.accent} textColor={p.onAccent} placement="top-start" offset={[40, 24]}>
          <Box width={160} height={96} radius={16} color={p.line} />
        </Badge>
      </Box>
      <List autofocus>
        <Button label="Add one" width={200} height={64} style={look} onPress={() => setCount(count() + 1)}>
          <Text fontSize={30} color={p.text}>
            Add one
          </Text>
        </Button>
        <Button label="Clear" width={200} height={64} style={look} onPress={() => setCount(0)}>
          <Text fontSize={30} color={p.text}>
            Clear
          </Text>
        </Button>
      </List>
    </Box>
  );
};
