// Live versions of the examples on docs/component/scroll-bar.
import { createSignal } from "solid-js";
import { Box, Button, List, Switch, type HostNode } from "@tvui-kit/component";
import { ScrollBar, scrollBar } from "@tvui-kit/component/scroll-bar";

const settings = ["Autoplay", "Subtitles", "Audio description", "Data saver", "Parental lock", "Notifications", "Previews", "Dark mode", "Captions", "Downloads"];

export const usage = () => {
  const [list, setList] = createSignal<HostNode | undefined>(undefined, { ownedWrite: true });
  return (
    <Box width={900} height={560} clip>
      <List ref={setList} orientation="vertical" gap={8} autofocus>
        {settings.map((label) => (
          <Switch label={label} width={840} justify="space-between" />
        ))}
      </List>
      <ScrollBar target={list} x={884} height={560} show="always" />
    </Box>
  );
};

export const row = () => {
  const [row, setRow] = createSignal<HostNode | undefined>(undefined, { ownedWrite: true });
  return (
    <Box width={1400} height={140}>
      <List ref={setRow} autofocus>
        {Array.from({ length: 14 }, (_, i) => (
          <Button>{`Episode ${i + 1}`}</Button>
        ))}
      </List>
      <ScrollBar target={row} orientation="horizontal" y={100} width={1400} show="always" />
    </Box>
  );
};

export const pointer = () => {
  const [list, setList] = createSignal<HostNode | undefined>(undefined, { ownedWrite: true });
  return (
    <Box width={900} height={560} clip>
      <List ref={setList} orientation="vertical" gap={8} autofocus>
        {settings.map((label) => (
          <Switch label={label} width={840} justify="space-between" />
        ))}
      </List>
      <ScrollBar target={list} x={884} height={560} />
    </Box>
  );
};

export const feature = () => {
  const bar = scrollBar({ show: "always" });
  const [list, setList] = createSignal<HostNode | undefined>(undefined, { ownedWrite: true });
  return (
    <Box width={900} height={560} clip>
      <List ref={setList} orientation="vertical" gap={8} autofocus>
        {settings.map((label) => (
          <Button width={840}>{label}</Button>
        ))}
      </List>
      {bar({ target: list, orientation: "vertical", x: 0, y: 0, width: 900, height: 560 })}
    </Box>
  );
};
