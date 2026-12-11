// Live versions of the examples on docs/base/toggle.
import { createSignal } from "solid-js";
import { Text, View } from "@solidtv/solid";
import { Button, List, Toggle, createToggle, type ToggleStateProps } from "@tvui-kit/base";
import { look } from "./look";

export const uncontrolled = () => (
  <Toggle
    autofocus
    label="Subtitles"
    defaultPressed={false}
    width={80}
    height={40}
    style={{ ...look, $pressed: { color: "#3b82f6ff" } }}
  />
);

export const controlled = () => {
  const [hdr, setHdr] = createSignal(true);
  return (
    <List orientation="vertical" gap={24} alignItems="center">
      <Toggle autofocus label="HDR" pressed={hdr()} onPressedChange={setHdr} width={80} height={40} style={{ ...look, $pressed: { color: "#3b82f6ff" } }} />
      <Text fontSize={30} color="#a3a3a3ff">{`HDR is ${hdr() ? "on" : "off"}`}</Text>
    </List>
  );
};

function Star(props: ToggleStateProps & { label: string; autofocus?: boolean }) {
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
      <View width={48} height={48} color={on() ? "#facc15ff" : "#404040ff"} />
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
