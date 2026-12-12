// Live versions of the examples on docs/base/toggle.
import { createSignal } from "solid-js";
import { Box, Button, List, Text, Toggle, createToggle, type ToggleStateProps } from "@tvui-kit/base";
import { useLook, usePalette } from "./look";

export const uncontrolled = () => {
  const p = usePalette();
  return <Toggle autofocus label="Subtitles" defaultPressed={false} width={80} height={40} style={{ ...useLook(p), $pressed: { color: p.accent } }} />;
};

export const controlled = () => {
  const p = usePalette();
  const [hdr, setHdr] = createSignal(true);
  return (
    <List orientation="vertical" gap={24} align="center">
      <Toggle autofocus label="HDR" pressed={hdr()} onPressedChange={setHdr} width={80} height={40} style={{ ...useLook(p), $pressed: { color: p.accent } }} />
      <Text fontSize={30} color={p.subtle}>{`HDR is ${hdr() ? "on" : "off"}`}</Text>
    </List>
  );
};

function Star(props: ToggleStateProps & { label: string; autofocus?: boolean }) {
  const p = usePalette();
  const look = useLook(p);
  const [on, toggle] = createToggle(props);
  return (
    <Button
      autofocus={props.autofocus}
      label={`${props.label}, ${on() ? "favourite" : "not favourite"}`}
      onPress={toggle}
      width={48}
      height={48}
      style={{ border: look.border, $focus: look.$focus }}
    >
      <Box width={48} height={48} color={on() ? "#facc15ff" : p.line} />
    </Button>
  );
}

export const custom = () => (
  <List gap={24}>
    <Star autofocus label="Dune" />
    <Star label="Arrival" defaultPressed />
    <Star label="Heat" />
  </List>
);
