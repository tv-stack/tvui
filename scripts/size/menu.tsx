// The styled Input with a MenuButton: the menu, and the adapter's overlay it draws in.
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { overlay } from "@tvui-kit/adapter-solidtv/overlay";
import { Input, List, MenuButton } from "@tvui-kit/component";

createRendererWith([overlay]).render(() => (
  <List>
    <Input label="Name" />
    <MenuButton items={[{ label: "Rename" }, { type: "separator" }, { label: "Delete", destructive: true }]}>More</MenuButton>
  </List>
));
