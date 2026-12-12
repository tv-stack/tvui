// Live version of the example on docs/base/tooltip.
import { Button, List, Text, Tooltip } from "@tvui-kit/base";
import { useLook, usePalette } from "./look";
import { useOverlayKit } from "./overlay-kit";

export const usage = () => {
  const p = usePalette();
  const look = useLook(p);
  const { label } = useOverlayKit(p);
  const bubble = { color: p.text, radius: 8, padding: [8, 16] } as const;
  const tip = { fontSize: 26, color: p.stage } as const;
  return (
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
};
