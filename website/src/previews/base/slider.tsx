// Live versions of the examples on docs/base/slider.
import { createSignal } from "solid-js";
import type { BoxStyleSheet } from "@tvui-kit/base";
import { Box, List, Slider, Text, type SliderValue } from "@tvui-kit/base";
import { sliderLook, usePalette, type Palette } from "./look";

const ring = (p: Palette): BoxStyleSheet => ({
  border: { width: 0, color: p.accent },
  $focus: { border: { width: 4, color: p.accent } },
});

export const usage = () => {
  const p = usePalette();
  const [volume, setVolume] = createSignal<SliderValue>(40);
  return (
    <Box direction="column" gap={24}>
      <Slider autofocus label="Volume" defaultValue={40} onValueChange={setVolume} {...sliderLook(p)} />
      <Text fontSize={30} color={p.subtle}>{`Volume ${volume()}`}</Text>
    </Box>
  );
};

export const range = () => {
  const p = usePalette();
  return <Slider autofocus label="Year" min={1950} max={2025} defaultValue={[1990, 2010]} minGap={5} {...sliderLook(p)} length={900} />;
};

export const vertical = () => {
  const p = usePalette();
  return (
    <List orientation="horizontal" gap={64} autofocus>
      <Slider orientation="vertical" label="Left" length={360} defaultValue={70} {...sliderLook(p)} />
      <Slider orientation="vertical" label="Right" length={360} defaultValue={55} {...sliderLook(p)} />
    </List>
  );
};

export const marks = () => {
  const p = usePalette();
  return (
    <Slider
      autofocus
      label="Text size"
      min={1}
      max={5}
      defaultValue={3}
      length={720}
      {...sliderLook(p)}
      marks={["XS", "S", "M", "L", "XL"].map((label, i) => ({
        value: i + 1,
        label,
      }))}
    />
  );
};

export const thumb = () => {
  const p = usePalette();
  return (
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
        <Box width={t.size} height={t.size} radius={12} color={t.active ? p.accent : p.line} direction="row" justify="center" align="center" style={ring(p)}>
          <Text fontSize={20} color={t.active ? p.onAccent : p.text}>{`${t.value}`}</Text>
        </Box>
      )}
    />
  );
};
