// The styled Input and a styled NumberInput: what the number-input modules cost.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, NumberInput } from "@tv-ui/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <NumberInput label="Copies" defaultValue={1} min={1} max={9} />
  </>
));
