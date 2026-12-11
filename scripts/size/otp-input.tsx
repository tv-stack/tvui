// The styled Input and a styled OtpInput: what the one-time-code modules cost.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, OtpInput } from "@tvui-kit/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <OtpInput label="Code" length={6} />
  </>
));
