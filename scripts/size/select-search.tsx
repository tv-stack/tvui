// The styled Input and a styled Select with a search field: what the opt-in search adds.
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { overlay } from "@tv-ui/adapter-solidtv/overlay";
import { Input, Select } from "@tv-ui/component";
import { selectSearch } from "@tv-ui/component/select/search";

createRendererWith([overlay]).render(() => (
  <>
    <Input label="Name" />
    <Select label="Country" items={["Canada", "Chile", "China"]} search={selectSearch()} />
  </>
));
