// The styled Input plus Shimmer text.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, Shimmer } from "@tvui-kit/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <Shimmer>Thinking…</Shimmer>
  </>
));
