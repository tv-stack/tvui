// The drag-scroll app on a phone: the adapter's touch extension after scroll and dragScroll, so a
// tap presses with no hover look and a swipe scrolls. What touch adds is this app less drag-scroll.
import { createSignal } from "solid-js";
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { scroll } from "@tvui-kit/adapter-solidtv/scroll";
import { dragScroll } from "@tvui-kit/adapter-solidtv/drag-scroll";
import { touch } from "@tvui-kit/adapter-solidtv/touch";
import { Box, Button, Input, List, type HostNode } from "@tvui-kit/component";
import { ScrollBar } from "@tvui-kit/component/scroll-bar";

createRendererWith([scroll, dragScroll, touch]).render(() => {
  const [list, setList] = createSignal<HostNode | undefined>(undefined, { ownedWrite: true });
  return (
    <Box width={1920} height={1080}>
      <Input label="Name" />
      <List ref={setList} orientation="vertical">
        <Button>One</Button>
        <Button>Two</Button>
      </List>
      <ScrollBar target={list} x={1904} height={1080} drag={{ snap: true }} show="scroll" />
    </Box>
  );
});
