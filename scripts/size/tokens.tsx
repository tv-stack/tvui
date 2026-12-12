// The styled Input with inline tokens: the opt-in module, and the adapter's overlay (suggestions, previews) and hover.
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { overlay } from "@tv-ui/adapter-solidtv/overlay";
import { hover } from "@tv-ui/adapter-solidtv/hover";
import { Input } from "@tv-ui/component";
import { createTokenTable, tokens } from "@tv-ui/component/input/tokens";

const table = createTokenTable();
const people = [{ id: "1", label: "Ada", kind: "person" }];

createRendererWith([overlay, hover]).render(() => (
  <Input label="To" extensions={[tokens({ table, triggers: [{ suggest: (q) => people.filter((p) => p.label.startsWith(q)) }] })]} />
));
