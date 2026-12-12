// The styled Tooltip.
// vs: plain-button
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { overlay } from "@tv-ui/adapter-solidtv/overlay";
import { focusScope } from "@tv-ui/adapter-solidtv/focus-scope";
import { Button, Tooltip } from "@tv-ui/component";

createRendererWith([overlay, focusScope]).render(() => (
  <Tooltip content="Search">
    <Button>Find</Button>
  </Tooltip>
));
