// The styled Input with a MenuButton: the menu, and the adapter's overlay it draws in.
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { overlay } from "@tv-ui/adapter-solidtv/overlay";
import { Input, List, MenuButton } from "@tv-ui/component";

createRendererWith([overlay]).render(() => (
  <List>
    <Input label="Name" />
    <MenuButton items={[{ label: "Rename" }, { type: "separator" }, { label: "Delete", destructive: true }]}>More</MenuButton>
  </List>
));
