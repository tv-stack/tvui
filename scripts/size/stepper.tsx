// The styled Input with a styled Stepper.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, List, Stepper } from "@tv-ui/component";

createRenderer().render(() => (
  <List orientation="vertical">
    <Stepper steps={[{ label: "Account" }, { label: "Plan" }]} />
    <Input label="Name" />
  </List>
));
