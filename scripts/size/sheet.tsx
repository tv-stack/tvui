// The styled Sheet.
// vs: plain-button
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { overlay } from "@tv-ui/adapter-solidtv/overlay";
import { focusScope } from "@tv-ui/adapter-solidtv/focus-scope";
import { Button, Sheet } from "@tv-ui/component";

createRendererWith([overlay, focusScope]).render(() => (
  <Sheet title="Filters" trigger={(d) => <Button onPress={d.open}>Filters</Button>}>
    <Button>Apply</Button>
  </Sheet>
));
