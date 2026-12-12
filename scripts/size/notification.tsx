// The styled notifications: a toaster and its Toaster.
// vs: plain-button
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { overlay } from "@tv-ui/adapter-solidtv/overlay";
import { focusScope } from "@tv-ui/adapter-solidtv/focus-scope";
import { Button, Toaster, createToaster } from "@tv-ui/component";

const toaster = createToaster();

createRendererWith([overlay, focusScope]).render(() => (
  <>
    <Button onPress={() => toaster.success("Saved")}>Save</Button>
    <Toaster toaster={toaster} />
  </>
));
