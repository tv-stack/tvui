// The styled AlertDialog: built on the Dialog's layer.
// vs: plain-button
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { overlay } from "@tvui-kit/adapter-solidtv/overlay";
import { focusScope } from "@tvui-kit/adapter-solidtv/focus-scope";
import { AlertDialog, Button } from "@tvui-kit/component";

createRendererWith([overlay, focusScope]).render(() => (
  <AlertDialog title="Delete profile?" variant="danger" confirmLabel="Delete" trigger={(d) => <Button onPress={d.open}>Delete</Button>} />
));
