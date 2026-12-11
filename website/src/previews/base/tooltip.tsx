// Live version of the example on docs/base/tooltip.
import { Button, List, Text, Tooltip } from "@tvui-kit/base";
import { look } from "./look";
import { label } from "./overlay-kit";

const bubble = { color: "#fafafaff", radius: 8, padding: [8, 16] } as const;
const tip = { fontSize: 26, color: "#0a0a0aff" } as const;

export const usage = () => (
  <List gap={24} autofocus>
    {["Play", "Restart", "Subtitles"].map((name) => (
      <Tooltip content={<Text {...tip}>{name}</Text>} announcement={name} width={200} height={48} bubble={bubble}>
        <Button label={name} width={200} height={64} style={look}>
          <Text {...label}>{name[0]!}</Text>
        </Button>
      </Tooltip>
    ))}
  </List>
);
