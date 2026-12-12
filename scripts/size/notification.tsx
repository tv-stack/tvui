// The styled notifications: a toaster and its Toaster.
// vs: plain-button
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { overlay } from "@tvui-kit/adapter-solidtv/overlay";
import { focusScope } from "@tvui-kit/adapter-solidtv/focus-scope";
import { Button, Toaster, createToaster } from "@tvui-kit/component";

const toaster = createToaster();

createRendererWith([overlay, focusScope]).render(() => (
  <>
    <Button onPress={() => toaster.success("Saved")}>Save</Button>
    <Toaster toaster={toaster} />
  </>
));
