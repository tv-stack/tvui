// Live versions of the examples on docs/component/rating.
import { createSignal } from "solid-js";
import { Box, List, Rating, Text, useTheme } from "@tvui-kit/component";

function Caption(props: { children: string }) {
  const theme = useTheme();
  return (
    <Text fontSize={theme.typography.sm.fontSize} lineHeight={theme.typography.sm.lineHeight} color={theme.colors.mutedForeground}>
      {props.children}
    </Text>
  );
}

export const usage = () => <Rating autofocus label="Rate this film" defaultValue={3} />;

export const controlled = () => {
  const [stars, setStars] = createSignal(0);
  return (
    <Box direction="column" gap={24}>
      <Rating autofocus label="Your rating" value={stars()} onValueChange={setStars} />
      <Caption>{stars() ? `You gave it ${stars()} of 5` : "Not rated yet"}</Caption>
    </Box>
  );
};

export const sizes = () => (
  <List orientation="vertical" gap={32} autofocus>
    <Rating size="sm" label="Small" defaultValue={3} />
    <Rating size="md" label="Medium" defaultValue={3} />
    <Rating size="lg" label="Large" defaultValue={3} />
  </List>
);

export const color = () => (
  <List orientation="vertical" gap={32} autofocus>
    <Rating label="Gold" color="#facc15ff" defaultValue={4} />
    <Rating label="Green" color="#22c55eff" defaultValue={2} />
  </List>
);

export const half = () => <Rating autofocus half label="Critics" defaultValue={3.5} />;

export const count = () => <Rating autofocus count={10} unit="points" label="Score" defaultValue={7} size="sm" />;

export const readOnly = () => {
  const theme = useTheme();
  return (
    <Box direction="row" align="center" gap={24}>
      <Rating readOnly half defaultValue={4.5} size="sm" color="#facc15ff" />
      <Text fontSize={theme.typography.sm.fontSize} color={theme.colors.mutedForeground}>
        4.5 · 1,204 reviews
      </Text>
    </Box>
  );
};

export const states = () => (
  <List orientation="vertical" gap={32} autofocus>
    <Rating label="Can clear" defaultValue={3} />
    <Rating label="Cannot clear" clearable={false} defaultValue={3} />
    <Rating label="Disabled" disabled defaultValue={2} />
  </List>
);

export const item = () => {
  const theme = useTheme();
  return (
    <Rating
      autofocus
      label="Spice level"
      unit="chillies"
      count={4}
      defaultValue={2}
      item={(p) => (
        <Box width={p.size} height={p.size} direction="row" justify="center" align="end">
          <Box width={p.size / 2} height={p.size} radius={p.size / 4} color={p.fill ? "#ef4444ff" : theme.colors.muted} alpha={p.preview ? 0.6 : 1} />
        </Box>
      )}
    />
  );
};
