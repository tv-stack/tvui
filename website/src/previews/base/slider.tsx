// Live versions of the examples on docs/base/slider.
import { createSignal } from "solid-js";
import type { BoxStyleSheet } from "@tvui-kit/base";
import { Box, List, Slider, Text, type SliderValue } from "@tvui-kit/base";

const ring: BoxStyleSheet = { border: { width: 0, color: "#3b82f6ff" }, $focus: { border: { width: 4, color: "#3b82f6ff" } } };

export const usage = () => {
  const [volume, setVolume] = createSignal<SliderValue>(40);
  return (
    <Box direction="column" gap={24}>
      <Slider autofocus label="Volume" defaultValue={40} onValueChange={setVolume} thumbFocusColor="#3b82f6ff" />
      <Text fontSize={30} color="#a3a3a3ff">{`Volume ${volume()}`}</Text>
    </Box>
  );
};

export const range = () => (
  <Slider autofocus label="Year" min={1950} max={2025} defaultValue={[1990, 2010]} minGap={5} thumbFocusColor="#3b82f6ff" length={900} />
);

export const vertical = () => (
  <List orientation="horizontal" gap={64} autofocus>
    <Slider orientation="vertical" label="Left" length={360} defaultValue={70} thumbFocusColor="#3b82f6ff" />
    <Slider orientation="vertical" label="Right" length={360} defaultValue={55} thumbFocusColor="#3b82f6ff" />
  </List>
);

export const marks = () => (
  <Slider
    autofocus
    label="Text size"
    min={1}
    max={5}
    defaultValue={3}
    length={720}
    thumbFocusColor="#3b82f6ff"
    marks={["XS", "S", "M", "L", "XL"].map((label, i) => ({ value: i + 1, label }))}
  />
);

export const thumb = () => (
  <Slider
    autofocus
    label="Zoom"
    min={50}
    max={200}
    step={10}
    defaultValue={100}
    length={720}
    thumbSize={56}
    trackThickness={4}
    thumb={(t) => (
      <Box width={t.size} height={t.size} radius={12} color={t.active ? "#3b82f6ff" : "#404040ff"} direction="row" justify="center" align="center" style={ring}>
        <Text fontSize={20}>{`${t.value}`}</Text>
      </Box>
    )}
  />
);
