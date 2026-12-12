// Live versions of the examples on docs/base/sidebar.
import { createSignal } from "solid-js";
import { Box, Button, Inert, List, Sidebar, Text, type SidebarGroup } from "@tvui-kit/base";
import { look } from "./look";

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

const item = { ...look, width: 320, justify: "start", color: "#00000000", $pressed: { color: "#262626ff" } } as const;

export const usage = () => <Sidebar autofocus groups={groups} defaultValue="home" width={360} height={840} color="#171717ff" itemStyle={item} textColor="#a3a3a3ff" activeTextColor="#fafafaff" mutedTextColor="#737373ff" />;

export const autoCollapse = () => {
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
        color="#171717ff"
        itemStyle={(s) => ({ ...item, width: s.collapsed ? 96 : 340 })}
        textColor="#a3a3a3ff"
        activeTextColor="#fafafaff"
        mutedTextColor="#737373ff"
      />
      <List gap={24} align="center">
        {[1, 2, 3].map((n) => (
          <Button autofocus={n === 1} label={`${page()} ${n}`} width={300} height={180} style={look}>
            <Text fontSize={30}>{`${page()} ${n}`}</Text>
          </Button>
        ))}
      </List>
    </List>
  );
};

export const nested = () => (
  <Sidebar
    autofocus
    defaultValue="drama"
    width={420}
    height={840}
    color="#171717ff"
    itemStyle={{ ...item, width: 400 }}
    textColor="#a3a3a3ff"
    activeTextColor="#fafafaff"
    header={() => (
      <Inert height={96} direction="row" align="center" padding={[0, 28]}>
        <Text fontSize={36}>Cinema</Text>
      </Inert>
    )}
    footer={({ onFocusChange }) => (
      <Box padding={[24, 0]}>
        <Button label="Settings" width={400} height={64} style={{ ...look, justify: "start", padding: [0, 28] }} onFocusChange={onFocusChange}>
          <Text fontSize={30}>Settings</Text>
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
      { value: "shows", label: "Shows", items: [{ value: "new", label: "New episodes" }] },
    ]}
  />
);
