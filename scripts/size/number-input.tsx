// The styled Input and a styled NumberInput: what the number-input modules cost.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, NumberInput } from "@tvui-kit/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <NumberInput label="Copies" defaultValue={1} min={1} max={9} />
  </>
));
