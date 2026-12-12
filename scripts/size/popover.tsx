// The styled Popover.
// vs: plain-button
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { overlay } from "@tvui-kit/adapter-solidtv/overlay";
import { focusScope } from "@tvui-kit/adapter-solidtv/focus-scope";
import { Button, Popover } from "@tvui-kit/component";

createRendererWith([overlay, focusScope]).render(() => (
  <Popover title="Audio" trigger={(p) => <Button onPress={p.toggle}>Audio</Button>}>
    <Button>English</Button>
  </Popover>
));
