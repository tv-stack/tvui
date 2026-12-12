// The styled Dialog: the overlay components' shared layer, and the adapter's overlay and focus scope.
// vs: plain-button
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { overlay } from "@tvui-kit/adapter-solidtv/overlay";
import { focusScope } from "@tvui-kit/adapter-solidtv/focus-scope";
import { Button, Dialog } from "@tvui-kit/component";

createRendererWith([overlay, focusScope]).render(() => (
  <Dialog title="Sign out?" footer={<Button>Sign out</Button>} trigger={(d) => <Button onPress={d.open}>Account</Button>} />
));
