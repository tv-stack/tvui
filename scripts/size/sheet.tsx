// The styled Sheet.
// vs: plain-button
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { overlay } from "@tvui-kit/adapter-solidtv/overlay";
import { focusScope } from "@tvui-kit/adapter-solidtv/focus-scope";
import { Button, Sheet } from "@tvui-kit/component";

createRendererWith([overlay, focusScope]).render(() => (
  <Sheet title="Filters" trigger={(d) => <Button onPress={d.open}>Filters</Button>}>
    <Button>Apply</Button>
  </Sheet>
));
