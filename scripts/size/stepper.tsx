// The styled Input with a styled Stepper.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, List, Stepper } from "@tvui-kit/component";

createRenderer().render(() => (
  <List orientation="vertical">
    <Stepper steps={[{ label: "Account" }, { label: "Plan" }]} />
    <Input label="Name" />
  </List>
));
