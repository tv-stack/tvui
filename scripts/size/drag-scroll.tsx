// The scroll-bar app with press-and-drag scrolling: the adapter's dragScroll extension and the bar's
// `drag` (snap included). What drag scrolling adds over scroll-bar.
import { createSignal } from "solid-js";
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { scroll } from "@tvui-kit/adapter-solidtv/scroll";
import { dragScroll } from "@tvui-kit/adapter-solidtv/drag-scroll";
import { Box, Button, Input, List, type HostNode } from "@tvui-kit/component";
import { ScrollBar } from "@tvui-kit/component/scroll-bar";

createRendererWith([scroll, dragScroll]).render(() => {
  const [list, setList] = createSignal<HostNode | undefined>(undefined, { ownedWrite: true });
  return (
    <Box width={1920} height={1080}>
      <Input label="Name" />
      <List ref={setList} orientation="vertical">
        <Button>One</Button>
        <Button>Two</Button>
      </List>
      <ScrollBar target={list} x={1904} height={1080} drag={{ snap: true }} />
    </Box>
  );
});
