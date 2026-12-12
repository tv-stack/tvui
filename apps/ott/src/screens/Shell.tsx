// The frame of every top-bar section: the menu bar above the section's content, in one vertical
// List, so Down goes from the bar to the content and Up comes back.
import { createSignal, type Element } from "solid-js";
import { Box, Button, List, Text, useTheme, type HostNode } from "@tvui-kit/component";
import { TopNav } from "@tvui-kit/block/top-nav";
import { appRoot, push, showSection, type Section } from "../router";
import { profile } from "../state";
import { bars } from "../scrollbars";
import { stage } from "../desktop";

const sections = [
  { id: "home", label: "Home" },
  { id: "movies", label: "Movies" },
  { id: "series", label: "Series" },
  { id: "search", label: "Search" },
  { id: "settings", label: "Settings" },
];

/**
 * `focusNav` puts the focus on the bar when the screen opens; otherwise the content takes it with its
 * own `autofocus`. The list starts at its first row and scrolls from there, step by step. On a
 * desktop, a scroll bar at the right edge shows how far it has scrolled, and scrolls it.
 */
export function Shell(props: { section: Section; children: Element; focusNav?: boolean }) {
  const theme = useTheme();
  const [page, setPage] = createSignal<HostNode | undefined>(undefined, { ownedWrite: true });
  return (
    <Box width={stage.width} height={stage.height} color={theme.colors.background}>
      <List ref={setPage} orientation="vertical" width={stage.width} gap={theme.spacing.sm} scroll="edge">
        {/* A phone held upright (a stage under 1200 wide) leaves the wordmark out, so the tabs fit. */}
        <TopNav
          autofocus={props.focusNav}
          items={sections}
          active={props.section}
          onActivate={(id) => id !== props.section && showSection(id as Section)}
          start={stage.width >= 1200 && <Text fontFamily={theme.typography.fontFamily} fontSize={theme.typography.lg.fontSize} color={theme.colors.foreground}>OTT</Text>}
          end={
            <Button variant="ghost" size="sm" label={`Profile: ${profile().name}. Switch profile`} onPress={() => push(appRoot)}>
              {profile().name}
            </Button>
          }
        />
        {props.children}
      </List>
      {bars?.({ target: page, orientation: "vertical", x: 0, y: 0, width: stage.width, height: stage.height })}
    </Box>
  );
}
