// The styled Popover.
// vs: plain-button
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { overlay } from "@tv-ui/adapter-solidtv/overlay";
import { focusScope } from "@tv-ui/adapter-solidtv/focus-scope";
import { Button, Popover } from "@tv-ui/component";

createRendererWith([overlay, focusScope]).render(() => (
  <Popover title="Audio" trigger={(p) => <Button onPress={p.toggle}>Audio</Button>}>
    <Button>English</Button>
  </Popover>
));
