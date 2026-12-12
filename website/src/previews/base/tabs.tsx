// Live versions of the examples on docs/base/tabs.
import { createSignal } from "solid-js";
import { Box, Button, List, Tabs, Text, type TabItem } from "@tvui-kit/base";
import { look } from "./look";

const items: TabItem[] = [
  { value: "home", label: "Home" },
  { value: "movies", label: "Movies" },
  { value: "shows", label: "Shows" },
  { value: "kids", label: "Kids", disabled: true },
  { value: "live", label: "Live TV" },
];

// One look for every example: the selected tab ($pressed) filled, the focused one ringed.
const tab = { ...look, justify: "start", height: 64, padding: [0, 28], color: "#00000000", $pressed: { color: "#3b82f6ff" } } as const;

export const usage = () => <Tabs autofocus items={items} gap={8} tabStyle={tab} textColor="#fafafaff" />;

export const panels = () => {
  const [value, setValue] = createSignal("home");
  return (
    <List orientation="vertical" gap={40}>
      <Tabs autofocus items={items} value={value()} onValueChange={setValue} gap={8} tabStyle={tab} textColor="#fafafaff" />
      <List gap={24}>
        {[1, 2, 3].map((n) => (
          <Button label={`${value()} ${n}`} width={320} height={180} style={look}>
            <Text fontSize={30} color="#fafafaff">{`${value()} ${n}`}</Text>
          </Button>
        ))}
      </List>
    </List>
  );
};

export const automatic = () => {
  const [value, setValue] = createSignal("home");
  return (
    <List orientation="vertical" gap={40}>
      <Tabs autofocus items={items} activation="automatic" activationDelay={300} value={value()} onValueChange={setValue} gap={8} tabStyle={tab} textColor="#fafafaff" />
      <Text fontSize={30} color="#a3a3a3ff">{`Showing: ${value()}`}</Text>
    </List>
  );
};

export const custom = () => (
  <Tabs
    autofocus
    items={[
      { value: "inbox", label: "Inbox", badge: 4 },
      { value: "sent", label: "Sent" },
      { value: "drafts", label: "Drafts", badge: 1 },
    ]}
    gap={8}
    tabStyle={(s) => ({ ...look, justify: "start", height: 72, padding: [0, 24], gap: 12, color: s.selected ? "#fafafaff" : "#262626ff" })}
    tab={(item, state) => (
      <>
        <Text fontSize={30} color={state().selected ? "#0a0a0aff" : "#fafafaff"}>
          {item.label}
        </Text>
        {item.badge !== undefined && (
          <Box width={40} height={40} radius={20} color="#dc2626ff" direction="row" justify="center" align="center">
            <Text fontSize={24} color="#fafafaff">{String(item.badge)}</Text>
          </Box>
        )}
      </>
    )}
  />
);

export const prefixSuffix = () => (
  <Tabs
    autofocus
    items={items.slice(0, 3)}
    gap={8}
    tabStyle={tab}
    textColor="#fafafaff"
    prefix={
      <Button label="Back" width={64} height={64} style={look}>
        <Text fontSize={30}>&lt;</Text>
      </Button>
    }
    suffix={
      <Button label="Search" width={140} height={64} style={look}>
        <Text fontSize={30}>Search</Text>
      </Button>
    }
  />
);

export const vertical = () => (
  <Tabs autofocus orientation="vertical" items={items} gap={8} tabStyle={{ ...tab, width: 320, justify: "start" }} textColor="#fafafaff" />
);
