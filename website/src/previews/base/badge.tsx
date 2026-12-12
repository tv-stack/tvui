// Live versions of the examples on docs/base/badge.
import { createSignal } from "solid-js";
import { Badge, Box, Button, List, Text } from "@tvui-kit/base";
import { look } from "./look";

export const usage = () => {
  const [count, setCount] = createSignal(3);
  return (
    <Box direction="column" gap={48}>
      <Box direction="row" gap={64}>
        <Badge count={count()} color="#dc2626ff" textColor="#ffffffff" border={{ width: 3, color: "#0a0a0aff" }} motion={{ duration: 200 }}>
          <Box width={96} height={96} radius={16} color="#404040ff" />
        </Badge>
        <Badge dot color="#22c55eff" placement="bottom-end" offset={[-12, -12]} dotSize={24}>
          <Box width={96} height={96} radius={48} color="#404040ff" />
        </Badge>
        <Badge content="NEW" size={36} color="#3b82f6ff" textColor="#ffffffff" placement="top-start" offset={[40, 24]}>
          <Box width={160} height={96} radius={16} color="#404040ff" />
        </Badge>
      </Box>
      <List autofocus>
        <Button label="Add one" width={200} height={64} style={look} onPress={() => setCount(count() + 1)}>
          <Text fontSize={30} color="#fafafaff">Add one</Text>
        </Button>
        <Button label="Clear" width={200} height={64} style={look} onPress={() => setCount(0)}>
          <Text fontSize={30} color="#fafafaff">Clear</Text>
        </Button>
      </List>
    </Box>
  );
};
