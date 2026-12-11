// Live versions of the examples on docs/component/slider.
import { createSignal } from "solid-js";
import { sliderThumbs } from "@tvui-kit/core";
import { Box, List, Slider, Text, useTheme, type SliderValue } from "@tvui-kit/component";

function Caption(props: { children: string }) {
  const theme = useTheme();
  return (
    <Text fontSize={theme.typography.sm.fontSize} lineHeight={theme.typography.sm.lineHeight} color={theme.colors.mutedForeground}>
      {props.children}
    </Text>
  );
}

const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export const usage = () => <Slider autofocus label="Volume" defaultValue={40} />;

export const events = () => {
  const [position, setPosition] = createSignal(754);
  const [seeked, setSeeked] = createSignal(754);
  return (
    <Box direction="column" gap={24}>
      <Slider
        autofocus
        label="Episode 4"
        width={1200}
        max={2580}
        value={position()}
        formatValue={time}
        largeStep={30}
        onValueChange={(v) => setPosition(v as number)}
        onValueCommit={(v) => setSeeked(v as number)}
      />
      <Caption>{`Seeked to ${time(seeked())}`}</Caption>
    </Box>
  );
};

export const range = () => {
  const [price, setPrice] = createSignal<SliderValue>([20, 80]);
  return (
    <Box direction="column" gap={24}>
      <Slider autofocus label="Price" defaultValue={[20, 80]} minGap={10} formatValue={(v) => `$${v}`} onValueChange={setPrice} />
      <Caption>{`Showing films from $${sliderThumbs(price())[0]} to $${sliderThumbs(price())[1]}`}</Caption>
    </Box>
  );
};

export const vertical = () => (
  <List orientation="horizontal" gap={48} autofocus>
    {["60", "230", "910", "3.6k", "14k"].map((band, i) => (
      <Slider orientation="vertical" height={360} label={band} min={-12} max={12} defaultValue={[2, 4, 0, -3, 5][i]} formatValue={(v) => `${v} dB`} />
    ))}
  </List>
);

export const steps = () => (
  <List orientation="vertical" gap={40} autofocus>
    <Slider label="Opacity" min={0} max={1} step={0.05} defaultValue={0.8} formatValue={(v) => `${Math.round(v * 100)}%`} />
    <Slider label="Temperature" min={-10} max={40} step={0.5} defaultValue={21.5} formatValue={(v) => `${v} °C`} />
  </List>
);

export const marks = () => (
  <Slider
    autofocus
    label="Playback speed"
    min={0.5}
    max={2}
    step={0.25}
    defaultValue={1}
    width={720}
    formatValue={(v) => `${v}x`}
    marks={[0.5, 1, 1.5, 2].map((v) => ({ value: v, label: `${v}x` }))}
  />
);

export const scale = () => (
  <Slider autofocus label="Bitrate" scale="log" min={100} max={50000} step={100} defaultValue={4000} formatValue={(v) => `${v} kbps`} />
);

export const sizes = () => (
  <List orientation="vertical" gap={40} autofocus>
    <Slider size="sm" label="Small" defaultValue={30} />
    <Slider size="md" label="Medium (default)" defaultValue={50} />
    <Slider size="lg" label="Large" defaultValue={70} />
  </List>
);

export const color = () => (
  <List orientation="vertical" gap={40} autofocus>
    <Slider label="Brightness" color="#facc15ff" defaultValue={65} />
    <Slider label="Bass" color="#22c55eff" defaultValue={[30, 70]} />
  </List>
);

export const disabled = () => (
  <List orientation="vertical" gap={40} autofocus>
    <Slider label="Volume" defaultValue={40} />
    <Slider label="Balance (disabled)" disabled defaultValue={50} />
  </List>
);
