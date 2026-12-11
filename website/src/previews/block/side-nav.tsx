// Live versions of the examples on docs/block/side-nav.
import { createSignal } from "solid-js";
import { Box, List, Text, useTheme } from "@tvui-kit/component";
import { SideNav } from "@tvui-kit/block/side-nav";
import { ContentRail } from "@tvui-kit/block/rail";
import { posters } from "./data";

const sections = [
  { id: "home", label: "Home" },
  { id: "movies", label: "Movies" },
  { id: "series", label: "Series" },
  { id: "search", label: "Search" },
  { id: "settings", label: "Settings" },
];

export const usage = () => {
  const theme = useTheme();
  const [active, setActive] = createSignal("home");
  return (
    <List autofocus selected={1} height={840} align="start" gap={40}>
      <SideNav height={840} items={sections} active={active()} onActivate={setActive} />
      <Box direction="column" gap={24} width={1300}>
        <Text fontSize={theme.typography.lg.fontSize} color={theme.colors.foreground}>Press Left to open the menu</Text>
        <ContentRail title="Popular" items={posters} width={1300} />
      </Box>
    </List>
  );
};
