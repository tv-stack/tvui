// Live versions of the examples on docs/component/select.
import { createSignal } from "solid-js";
import { Box, List, Select, Text, useTheme, type SelectOption } from "@tvui-kit/component";
import { selectSearch } from "@tvui-kit/component/select/search";

function Caption(props: { children: string }) {
  const theme = useTheme();
  return (
    <Text fontSize={theme.typography.sm.fontSize} lineHeight={theme.typography.sm.lineHeight} color={theme.colors.mutedForeground}>
      {props.children}
    </Text>
  );
}

const countries = [
  "Argentina",
  "Australia",
  "Brazil",
  "Canada",
  "Chile",
  "China",
  "Denmark",
  "Egypt",
  "Finland",
  "France",
  "Germany",
  "India",
  "Italy",
  "Japan",
  "Kenya",
  "Mexico",
  "Norway",
  "Peru",
  "Spain",
  "Sweden",
  "Vietnam",
];

export const usage = () => <Select autofocus label="Quality" items={["Auto", "1080p", "720p", "480p"]} defaultValue="Auto" />;

export const controlled = () => {
  const [quality, setQuality] = createSignal<string | null>("Auto");
  return (
    <Box direction="column" gap={24}>
      <Select autofocus label="Quality" items={["Auto", "1080p", "720p"]} value={quality()} onValueChange={setQuality} />
      <Caption>{`Streaming quality: ${quality()}`}</Caption>
    </Box>
  );
};

export const placeholder = () => <Select autofocus label="Country" placeholder="Choose a country" items={countries} clearable maxVisible={5} />;

export const options = () => (
  <Select
    autofocus
    label="Plan"
    defaultValue="standard"
    items={[
      { value: "basic", label: "Basic", description: "One screen, HD" },
      { value: "standard", label: "Standard", description: "Two screens, Full HD" },
      { value: "premium", label: "Premium", description: "Four screens, 4K and HDR" },
      { value: "family", label: "Family", description: "Coming soon", disabled: true },
    ]}
  />
);

export const groups = () => (
  <Select
    autofocus
    label="Audio"
    defaultValue="en-51"
    items={[
      {
        group: "English",
        options: [
          { value: "en-51", label: "English 5.1" },
          { value: "en-st", label: "English Stereo" },
          { value: "en-ad", label: "English (Audio Description)" },
        ],
      },
      {
        group: "Other languages",
        options: [
          { value: "de", label: "Deutsch" },
          { value: "es", label: "Espanol" },
          { value: "it", label: "Italiano" },
        ],
      },
    ]}
  />
);

export const search = () => (
  <Select
    autofocus
    label="Country"
    placeholder="Choose a country"
    items={countries}
    search={selectSearch()}
    searchPlaceholder="Search countries"
    maxVisible={5}
  />
);

export const sizes = () => (
  <List orientation="vertical" gap={24} autofocus>
    <Select size="sm" label="Small" items={["One", "Two"]} defaultValue="One" width={360} />
    <Select label="Medium (default)" items={["One", "Two"]} defaultValue="One" width={420} />
    <Select size="lg" label="Large" items={["One", "Two"]} defaultValue="One" width={480} />
  </List>
);

export const states = () => (
  <List orientation="vertical" gap={24} autofocus>
    <Select label="Subtitles" description="Shown on every title" items={["Off", "English", "Deutsch"]} defaultValue="Off" />
    <Select label="Profile" placeholder="Choose a profile" items={["Kids", "Guest"]} error="Choose a profile to go on" />
    <Select label="Region" items={["Europe"]} defaultValue="Europe" disabled />
  </List>
);

const colors: SelectOption<string>[] = [
  { value: "#ef4444ff", label: "Red" },
  { value: "#f59e0bff", label: "Amber" },
  { value: "#22c55eff", label: "Green" },
  { value: "#3b82f6ff", label: "Blue" },
];

export const custom = () => {
  const theme = useTheme();
  const swatch = (color: string) => <Box width={28} height={28} radius={14} color={color as `#${string}`} />;
  const row = (option: SelectOption<string> | null, color = theme.colors.foreground) => (
    <Box direction="row" align="center" gap={16}>
      {option ? swatch(option.value) : null}
      <Text fontSize={theme.typography.md.fontSize} color={color}>
        {option?.label ?? "No color"}
      </Text>
    </Box>
  );
  return (
    <Select
      autofocus
      label="Subtitle color"
      items={colors}
      defaultValue="#f59e0bff"
      width={360}
      menuWidth={280}
      renderValue={(option) => row(option)}
      renderItem={(option, state) => row(option, state.focused ? "#ffffffff" : theme.colors.foreground)}
    />
  );
};

export const events = () => {
  const [log, setLog] = createSignal("Nothing yet");
  return (
    <Box direction="column" gap={24}>
      <Select
        autofocus
        label="Speed"
        items={["0.5x", "1x", "1.5x", "2x"]}
        defaultValue="1x"
        onOpenChange={(open) => setLog(open ? "Opened" : "Closed")}
        onValueChange={(value) => setLog(`Chose ${value}`)}
      />
      <Caption>{log()}</Caption>
    </Box>
  );
};

export const form = () => {
  const [mode, setMode] = createSignal<string | null>("Standard");
  return (
    <List orientation="vertical" gap={24} autofocus>
      <Select label="Picture mode" items={["Vivid", "Standard", "Cinema", "Game"]} value={mode()} onValueChange={setMode} />
      <Select label="Sound output" items={["TV speakers", "Soundbar", "Bluetooth"]} defaultValue="TV speakers" />
      <Select label="Sleep timer" items={["Off", "15 minutes", "30 minutes", "1 hour"]} defaultValue="Off" placement="above" />
    </List>
  );
};
