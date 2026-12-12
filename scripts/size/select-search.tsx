// The styled Input and a styled Select with a search field: what the opt-in search adds.
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { overlay } from "@tvui-kit/adapter-solidtv/overlay";
import { Input, Select } from "@tvui-kit/component";
import { selectSearch } from "@tvui-kit/component/select/search";

createRendererWith([overlay]).render(() => (
  <>
    <Input label="Name" />
    <Select label="Country" items={["Canada", "Chile", "China"]} search={selectSearch()} />
  </>
));
