// The styled Input plus Shimmer text.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, Shimmer } from "@tv-ui/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <Shimmer>Thinking…</Shimmer>
  </>
));
