// The styled Alert on top of the plain Input: its own module and the base alert state.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Alert, Input } from "@tvui-kit/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <Alert variant="warning" title="Storage almost full" actions={[{ label: "Manage" }]} closable duration={6000}>
      Free up space to keep recording.
    </Alert>
  </>
));
