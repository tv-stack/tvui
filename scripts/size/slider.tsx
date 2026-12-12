// The styled Input and a styled Slider: what the slider modules cost.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, Slider } from "@tv-ui/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <Slider label="Volume" defaultValue={40} />
  </>
));
