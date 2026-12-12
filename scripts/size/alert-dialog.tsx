// The styled AlertDialog: built on the Dialog's layer.
// vs: plain-button
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { overlay } from "@tv-ui/adapter-solidtv/overlay";
import { focusScope } from "@tv-ui/adapter-solidtv/focus-scope";
import { AlertDialog, Button } from "@tv-ui/component";

createRendererWith([overlay, focusScope]).render(() => (
  <AlertDialog title="Delete profile?" variant="danger" confirmLabel="Delete" trigger={(d) => <Button onPress={d.open}>Delete</Button>} />
));
