// The styled Empty state on top of the plain Input.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Empty, Input } from "@tvui-kit/component";

createRenderer().render(() => (
  <>
    <Input label="Search" />
    <Empty icon="?" title="No results" description="Try another word." actions={[{ label: "Browse" }]} />
  </>
));
