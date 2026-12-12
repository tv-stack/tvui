// The styled Tooltip.
// vs: plain-button
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { overlay } from "@tvui-kit/adapter-solidtv/overlay";
import { focusScope } from "@tvui-kit/adapter-solidtv/focus-scope";
import { Button, Tooltip } from "@tvui-kit/component";

createRendererWith([overlay, focusScope]).render(() => (
  <Tooltip content="Search">
    <Button>Find</Button>
  </Tooltip>
));
