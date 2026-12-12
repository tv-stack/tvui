// Live versions of the examples on docs/base/rating.
import { createSignal } from "solid-js";
import type { BoxStyleSheet } from "@tvui-kit/base";
import { Box, Rating, RatingPip, Text } from "@tvui-kit/base";

const ring: BoxStyleSheet = {
  border: { width: 0, color: "#3b82f6ff" },
  radius: 12,
  $focus: { border: { width: 4, color: "#3b82f6ff" } },
};

export const usage = () => {
  const [value, setValue] = createSignal(3);
  return (
    <Box direction="column" gap={24}>
      <Rating autofocus label="Your rating" value={value()} onValueChange={setValue} inset={12} style={ring} />
      <Text fontSize={30} color="#a3a3a3ff">{`${value()} of 5`}</Text>
    </Box>
  );
};

export const half = () => <Rating autofocus half label="Rating" defaultValue={2.5} size={56} inset={12} style={ring} />;

export const pips = () => <Rating autofocus label="Rating" defaultValue={3} inset={12} style={ring} item={RatingPip} />;

export const item = () => (
  <Rating
    autofocus
    label="Signal"
    unit="bars"
    count={4}
    defaultValue={3}
    spacing={6}
    inset={12}
    style={ring}
    item={(p) => (
      <Box width={p.size} height={p.size} direction="row" align="end">
        <Box width={p.size} height={(p.size * (p.index + 1)) / 4} radius={4} color={p.fill ? "#22c55eff" : "#404040ff"} alpha={p.preview ? 0.6 : 1} />
      </Box>
    )}
  />
);

export const readOnly = () => <Rating readOnly defaultValue={4} size={32} />;
