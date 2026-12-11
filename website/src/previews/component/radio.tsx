// Live versions of the examples on docs/component/radio.
import { createSignal } from "solid-js";
import { Box, List, Radio, RadioGroup, Text, useTheme } from "@tvui-kit/component";

function Caption(props: { children: string }) {
  const theme = useTheme();
  return (
    <Text fontSize={theme.typography.sm.fontSize} lineHeight={theme.typography.sm.lineHeight} color={theme.colors.mutedForeground}>
      {props.children}
    </Text>
  );
}

export const usage = () => <RadioGroup autofocus options={["Auto", "1080p", "720p", "480p"]} defaultValue="Auto" />;

export const children = () => (
  <RadioGroup autofocus defaultValue="en">
    <Radio value="en" label="English" />
    <Radio value="de" label="Deutsch" />
    <Radio value="it" label="Italiano" />
  </RadioGroup>
);

export const controlled = () => {
  const [quality, setQuality] = createSignal("Auto");
  return (
    <Box direction="column" gap={24}>
      <RadioGroup autofocus options={["Auto", "1080p", "720p"]} value={quality()} onValueChange={setQuality} />
      <Caption>{`Streaming quality: ${quality()}`}</Caption>
    </Box>
  );
};

export const horizontal = () => (
  <RadioGroup autofocus orientation="horizontal" options={["Small", "Medium", "Large"]} defaultValue="Medium" />
);

export const descriptions = () => (
  <RadioGroup
    autofocus
    defaultValue="standard"
    options={[
      { value: "basic", label: "Basic", description: "One screen, HD" },
      { value: "standard", label: "Standard", description: "Two screens, Full HD" },
      { value: "premium", label: "Premium", description: "Four screens, 4K and HDR" },
    ]}
  />
);

export const content = () => {
  const theme = useTheme();
  const price = (text: string) => (
    <Text fontSize={theme.typography.md.fontSize} lineHeight={theme.typography.md.lineHeight} color={theme.colors.primary}>
      {text}
    </Text>
  );
  return (
    <RadioGroup autofocus orientation="horizontal" defaultValue="year">
      <Radio value="month" label="Monthly" description="Cancel any time">
        {price("$9.99 / month")}
      </Radio>
      <Radio value="year" label="Yearly" description="Two months free">
        {price("$99 / year")}
      </Radio>
    </RadioGroup>
  );
};

export const sizes = () => (
  <List orientation="horizontal" gap={64} autofocus>
    <RadioGroup size="sm" options={["Small", "Option"]} defaultValue="Small" />
    <RadioGroup size="md" options={["Medium", "Option"]} defaultValue="Medium" />
    <RadioGroup size="lg" options={["Large", "Option"]} defaultValue="Large" />
  </List>
);

export const disabled = () => (
  <List orientation="horizontal" gap={64} autofocus>
    <RadioGroup
      defaultValue="wifi"
      options={[
        { value: "wifi", label: "Wi-Fi" },
        { value: "ethernet", label: "Ethernet", description: "No cable", disabled: true },
        { value: "mobile", label: "Mobile hotspot" },
      ]}
    />
    <RadioGroup disabled options={["On", "Off"]} defaultValue="Off" />
  </List>
);

export const followFocus = () => (
  <RadioGroup autofocus followFocus orientation="horizontal" options={["Movies", "Series", "Kids"]} defaultValue="Movies" />
);

export const settings = () => {
  const theme = useTheme();
  const [mode, setMode] = createSignal("standard");
  const heading = (text: string) => (
    <Text fontSize={theme.typography.md.fontSize} lineHeight={theme.typography.md.lineHeight} color={theme.colors.foreground}>
      {text}
    </Text>
  );
  return (
    <List orientation="horizontal" gap={96} autofocus>
      <Box direction="column" gap={16} width={360}>
        {heading("Picture mode")}
        <RadioGroup
          value={mode()}
          onValueChange={setMode}
          options={[
            { value: "vivid", label: "Vivid" },
            { value: "standard", label: "Standard" },
            { value: "cinema", label: "Cinema", description: "Warmer, as the director meant" },
            { value: "game", label: "Game", description: "Lowest input lag" },
          ]}
        />
      </Box>
      <Box direction="column" gap={16} width={360}>
        {heading("Sound output")}
        <RadioGroup options={["TV speakers", "Soundbar", "Bluetooth"]} defaultValue="TV speakers" />
      </Box>
    </List>
  );
};
