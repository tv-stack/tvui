// Live versions of the examples on docs/base/rating.
import { createSignal } from "solid-js";
import type { BoxStyleSheet } from "@tvui-kit/base";
import { Box, Rating, RatingPip, Text } from "@tvui-kit/base";
import { usePalette, type Palette } from "./look";

const ring = (p: Palette): BoxStyleSheet => ({
  border: { width: 0, color: p.accent },
  radius: 12,
  $focus: { border: { width: 4, color: p.accent } },
});

export const usage = () => {
  const p = usePalette();
  const [value, setValue] = createSignal(3);
  return (
    <Box direction="column" gap={24}>
      <Rating autofocus label="Your rating" value={value()} onValueChange={setValue} inset={12} style={ring(p)} emptyColor={p.line} />
      <Text fontSize={30} color={p.subtle}>{`${value()} of 5`}</Text>
    </Box>
  );
};

export const half = () => {
  const p = usePalette();
  return <Rating autofocus half label="Rating" defaultValue={2.5} size={56} inset={12} style={ring(p)} emptyColor={p.line} />;
};

export const pips = () => {
  const p = usePalette();
  return <Rating autofocus label="Rating" defaultValue={3} inset={12} style={ring(p)} item={RatingPip} emptyColor={p.line} />;
};

export const item = () => {
  const p = usePalette();
  return (
    <Rating
      autofocus
      label="Signal"
      unit="bars"
      count={4}
      defaultValue={3}
      spacing={6}
      inset={12}
      style={ring(p)}
      item={(i) => (
        <Box width={i.size} height={i.size} direction="row" align="end">
          <Box width={i.size} height={(i.size * (i.index + 1)) / 4} radius={4} color={i.fill ? "#22c55eff" : p.line} alpha={i.preview ? 0.6 : 1} />
        </Box>
      )}
    />
  );
};

export const readOnly = () => {
  const p = usePalette();
  return <Rating readOnly defaultValue={4} size={32} emptyColor={p.line} />;
};
