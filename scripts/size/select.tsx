// The styled Input and a styled Select, with the overlay its menu opens in: what the select modules cost.
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { overlay } from "@tvui-kit/adapter-solidtv/overlay";
import { Input, Select } from "@tvui-kit/component";

createRendererWith([overlay]).render(() => (
  <>
    <Input label="Name" />
    <Select label="Quality" items={["Auto", "1080p", "720p"]} defaultValue="Auto" />
  </>
));
