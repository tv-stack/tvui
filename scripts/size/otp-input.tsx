// The styled Input and a styled OtpInput: what the one-time-code modules cost.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, OtpInput } from "@tv-ui/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <OtpInput label="Code" length={6} />
  </>
));
