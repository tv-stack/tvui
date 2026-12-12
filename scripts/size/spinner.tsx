// The styled Input plus a Spinner.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, Spinner } from "@tv-ui/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <Spinner label="Loading" />
  </>
));
