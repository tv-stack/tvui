// Live versions of the examples on docs/component/sidebar.
import { createSignal } from "solid-js";
import { Box, Button, Inert, List, Sidebar, Text, useTheme, type SidebarGroup } from "@tvui-kit/component";

const groups: SidebarGroup[] = [
  {
    items: [
      { value: "home", label: "Home" },
      { value: "search", label: "Search" },
      { value: "live", label: "Live TV" },
    ],
  },
  {
    label: "Library",
    items: [
      { value: "list", label: "My list" },
      { value: "downloads", label: "Downloads", badge: 3 },
      { value: "kids", label: "Kids", disabled: true },
    ],
  },
];

export const usage = () => <Sidebar autofocus groups={groups} defaultValue="home" height={840} />;

export const autoCollapse = () => {
  const [page, setPage] = createSignal("home");
  return (
    <List gap={48} height={840}>
      <Sidebar groups={groups} value={page()} onValueChange={setPage} collapsed="auto" height={840} />
      <List align="center">
        {[1, 2, 3].map((n) => (
          <Button autofocus={n === 1} variant="secondary" width={300} height={170}>{`${page()} ${n}`}</Button>
        ))}
      </List>
    </List>
  );
};

export const headerFooter = () => {
  const theme = useTheme();
  return (
    <Sidebar
      autofocus
      defaultValue="drama"
      width={420}
      height={840}
      header={({ collapsed }) => (
        <Inert height={96} direction="row" align="center" padding={[0, theme.spacing.md]}>
          <Text fontFamily={theme.typography.fontFamily} fontSize={theme.typography.lg.fontSize} color={theme.colors.foreground}>
            {collapsed() ? "C" : "Cinema"}
          </Text>
        </Inert>
      )}
      footer={({ onFocusChange }) => (
        <Box padding={[theme.spacing.md, 0, 0, 0]}>
          <Button variant="ghost" width={404} onFocusChange={onFocusChange}>
            Settings
          </Button>
        </Box>
      )}
      items={[
        { value: "home", label: "Home" },
        { value: "movies", label: "Movies", items: [{ value: "action", label: "Action" }, { value: "drama", label: "Drama" }, { value: "comedy", label: "Comedy" }] },
        { value: "shows", label: "Shows", items: [{ value: "new", label: "New episodes" }] },
      ]}
    />
  );
};

export const collapsed = () => <Sidebar autofocus collapsed groups={groups} defaultValue="search" height={840} />;

export const right = () => (
  <List gap={48} height={840}>
    <List align="center">
      <Button autofocus variant="secondary" width={300} height={170}>
        Player
      </Button>
    </List>
    <Sidebar
      side="right"
      width={420}
      height={840}
      defaultValue="audio"
      items={[
        { value: "audio", label: "Audio", items: [{ value: "en", label: "English" }, { value: "fr", label: "Spanish" }] },
        { value: "subs", label: "Subtitles" },
        { value: "episodes", label: "Episodes", badge: 10 },
      ]}
    />
  </List>
);
