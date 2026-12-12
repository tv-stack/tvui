// The styled Input and a styled Slider: what the slider modules cost.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, Slider } from "@tvui-kit/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <Slider label="Volume" defaultValue={40} />
  </>
));
