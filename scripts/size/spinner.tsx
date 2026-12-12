// The styled Input plus a Spinner.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, Spinner } from "@tvui-kit/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <Spinner label="Loading" />
  </>
));
