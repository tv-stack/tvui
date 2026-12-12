// The scroll-bar app with the nearest-visible focus entry: the adapter's nearestVisible extension after
// scroll. What it adds over scroll-bar.
import { createSignal } from "solid-js";
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { scroll } from "@tvui-kit/adapter-solidtv/scroll";
import { nearestVisible } from "@tvui-kit/adapter-solidtv/focus-entry";
import { Box, Button, Input, List, type HostNode } from "@tvui-kit/component";
import { ScrollBar } from "@tvui-kit/component/scroll-bar";

createRendererWith([scroll, nearestVisible]).render(() => {
  const [list, setList] = createSignal<HostNode | undefined>(undefined, { ownedWrite: true });
  return (
    <Box width={1920} height={1080}>
      <Input label="Name" />
      <List ref={setList} orientation="vertical">
        <Button>One</Button>
        <Button>Two</Button>
      </List>
      <ScrollBar target={list} x={1904} height={1080} />
    </Box>
  );
});
