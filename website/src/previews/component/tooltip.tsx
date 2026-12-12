// Live versions of the examples on docs/component/tooltip.
import { Box, Button, List, Text, Tooltip, useTheme } from "@tvui-kit/component";
import { IconButton } from "../shared/overlays";

export const usage = () => (
  <Tooltip content="Add to my list">
    <Button autofocus>+ My list</Button>
  </Tooltip>
);

export const toolbar = () => (
  <List gap={24} autofocus>
    <Tooltip content="Back 10 seconds">
      <IconButton glyph="<" label="Back 10 seconds" />
    </Tooltip>
    <Tooltip content="Pause">
      <IconButton glyph="=" label="Pause" />
    </Tooltip>
    <Tooltip content="Forward 10 seconds">
      <IconButton glyph=">" label="Forward 10 seconds" />
    </Tooltip>
    <Tooltip content="Audio and subtitles" shortcut="Menu">
      <IconButton glyph="…" label="Audio and subtitles" />
    </Tooltip>
  </List>
);

export const placement = () => (
  <List gap={48} autofocus>
    {(["top", "bottom", "left", "right"] as const).map((side) => (
      <Tooltip content={`side="${side}"`} side={side}>
        <Button variant="secondary">{side}</Button>
      </Tooltip>
    ))}
  </List>
);

export const shortcut = () => (
  <List gap={24} autofocus>
    <Tooltip content="Search" shortcut="S">
      <IconButton glyph="?" label="Search" />
    </Tooltip>
    <Tooltip content="Subtitles" shortcut="CC">
      <IconButton glyph="T" label="Subtitles" />
    </Tooltip>
  </List>
);

export const long = () => (
  <Tooltip
    maxWidth={480}
    content="Downloads are kept for 30 days, or 48 hours after you start watching, whichever comes first."
    side="bottom"
  >
    <Button autofocus>Download</Button>
  </Tooltip>
);

export const custom = () => {
  const theme = useTheme();
  return (
    <Tooltip
      width={420}
      announcement="4K, Dolby Vision, Dolby Atmos"
      content={
        <Box direction="column" gap={4}>
          <Text fontSize={theme.typography.sm.fontSize} color={theme.colors.background}>
            Best quality available
          </Text>
          <Text fontSize={22} color={theme.colors.mutedForeground}>
            4K · Dolby Vision · Dolby Atmos
          </Text>
        </Box>
      }
    >
      <Button autofocus variant="secondary">
        4K
      </Button>
    </Tooltip>
  );
};

export const timing = () => (
  <List gap={24} autofocus>
    <Tooltip content="Shows at once" delay={0}>
      <Button variant="secondary">delay 0</Button>
    </Tooltip>
    <Tooltip content="Waits a second and a half" delay={1500}>
      <Button variant="secondary">delay 1500</Button>
    </Tooltip>
    <Tooltip content="Never shows" disabled>
      <Button variant="secondary">disabled</Button>
    </Tooltip>
  </List>
);
