// The styled Empty state on top of the plain Input.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Empty, Input } from "@tv-ui/component";

createRenderer().render(() => (
  <>
    <Input label="Search" />
    <Empty icon="?" title="No results" description="Try another word." actions={[{ label: "Browse" }]} />
  </>
));
