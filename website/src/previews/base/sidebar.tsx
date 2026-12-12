// Live versions of the examples on docs/base/sidebar.
import { createSignal } from "solid-js";
import { Box, Button, Inert, List, Sidebar, Text, type SidebarGroup } from "@tvui-kit/base";
import { useLook, usePalette, type Palette } from "./look";

const groups: SidebarGroup[] = [
  {
    items: [
      { value: "home", label: "Home" },
      { value: "search", label: "Search" },
    ],
  },
  {
    label: "Library",
    items: [
      { value: "list", label: "My list" },
      { value: "downloads", label: "Downloads", badge: 3 },
    ],
  },
];

// The current page ($pressed) on the fill, the focused item ringed; the panel and its text in the palette.
const item = (p: Palette) =>
  ({
    ...useLook(p),
    width: 320,
    justify: "start",
    color: "#00000000",
    $pressed: { color: p.fill },
  }) as const;
const panel = (p: Palette) =>
  ({
    color: p.panel,
    textColor: p.subtle,
    activeTextColor: p.text,
    mutedTextColor: p.subtle,
  }) as const;

export const usage = () => {
  const p = usePalette();
  return <Sidebar autofocus groups={groups} defaultValue="home" width={360} height={840} {...panel(p)} itemStyle={item(p)} />;
};

export const autoCollapse = () => {
  const p = usePalette();
  const look = useLook(p);
  const [page, setPage] = createSignal("home");
  return (
    <List gap={48} height={840}>
      <Sidebar
        groups={groups}
        value={page()}
        onValueChange={setPage}
        collapsed="auto"
        width={360}
        collapsedWidth={96}
        height={840}
        {...panel(p)}
        itemStyle={(s) => ({ ...item(p), width: s.collapsed ? 96 : 340 })}
      />
      <List gap={24} align="center">
        {[1, 2, 3].map((n) => (
          <Button autofocus={n === 1} label={`${page()} ${n}`} width={300} height={180} style={look}>
            <Text fontSize={30} color={p.text}>{`${page()} ${n}`}</Text>
          </Button>
        ))}
      </List>
    </List>
  );
};

export const nested = () => {
  const p = usePalette();
  const look = useLook(p);
  return (
    <Sidebar
      autofocus
      defaultValue="drama"
      width={420}
      height={840}
      {...panel(p)}
      itemStyle={{ ...item(p), width: 400 }}
      header={() => (
        <Inert height={96} direction="row" align="center" padding={[0, 28]}>
          <Text fontSize={36} color={p.text}>
            Cinema
          </Text>
        </Inert>
      )}
      footer={({ onFocusChange }) => (
        <Box padding={[24, 0]}>
          <Button label="Settings" width={400} height={64} style={{ ...look, justify: "start", padding: [0, 28] }} onFocusChange={onFocusChange}>
            <Text fontSize={30} color={p.text}>
              Settings
            </Text>
          </Button>
        </Box>
      )}
      items={[
        { value: "home", label: "Home" },
        {
          value: "movies",
          label: "Movies",
          items: [
            { value: "action", label: "Action" },
            { value: "drama", label: "Drama" },
          ],
        },
        {
          value: "shows",
          label: "Shows",
          items: [{ value: "new", label: "New episodes" }],
        },
      ]}
    />
  );
};
