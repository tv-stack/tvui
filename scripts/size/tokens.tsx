// The styled Input with inline tokens: the opt-in module, and the adapter's overlay (suggestions, previews) and hover.
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { overlay } from "@tvui-kit/adapter-solidtv/overlay";
import { hover } from "@tvui-kit/adapter-solidtv/hover";
import { Input } from "@tvui-kit/component";
import { createTokenTable, tokens } from "@tvui-kit/component/input/tokens";

const table = createTokenTable();
const people = [{ id: "1", label: "Ada", kind: "person" }];

createRendererWith([overlay, hover]).render(() => (
  <Input label="To" extensions={[tokens({ table, triggers: [{ suggest: (q) => people.filter((p) => p.label.startsWith(q)) }] })]} />
));
