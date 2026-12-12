// Every styled overlay component at once: what they share is counted once.
// vs: plain-button
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { overlay } from "@tvui-kit/adapter-solidtv/overlay";
import { focusScope } from "@tvui-kit/adapter-solidtv/focus-scope";
import { AlertDialog, Button, Dialog, Popover, Sheet, Toaster, Tooltip, createToaster } from "@tvui-kit/component";

const toaster = createToaster();

createRendererWith([overlay, focusScope]).render(() => (
  <>
    <Dialog title="Dialog" trigger={(d) => <Button onPress={d.open}>Dialog</Button>} />
    <AlertDialog title="Alert" trigger={(d) => <Button onPress={d.open}>Alert</Button>} />
    <Sheet title="Sheet" trigger={(d) => <Button onPress={d.open}>Sheet</Button>} />
    <Popover trigger={(p) => <Button onPress={p.toggle}>Popover</Button>}>
      <Button>Item</Button>
    </Popover>
    <Tooltip content="Tip">
      <Button>Tooltip</Button>
    </Tooltip>
    <Toaster toaster={toaster} />
  </>
));
