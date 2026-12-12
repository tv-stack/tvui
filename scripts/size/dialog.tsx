// The styled Dialog: the overlay components' shared layer, and the adapter's overlay and focus scope.
// vs: plain-button
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { overlay } from "@tv-ui/adapter-solidtv/overlay";
import { focusScope } from "@tv-ui/adapter-solidtv/focus-scope";
import { Button, Dialog } from "@tv-ui/component";

createRendererWith([overlay, focusScope]).render(() => (
  <Dialog title="Sign out?" footer={<Button>Sign out</Button>} trigger={(d) => <Button onPress={d.open}>Account</Button>} />
));
