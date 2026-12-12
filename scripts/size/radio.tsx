// The styled Input and a styled RadioGroup: what the radio modules cost.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, RadioGroup } from "@tvui-kit/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <RadioGroup options={["Auto", "1080p", "720p"]} defaultValue="Auto" />
  </>
));
