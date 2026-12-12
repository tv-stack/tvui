// The styled Input and an avatar group: the Avatar module (with Image and Icon), and the image extension.
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { image } from "@tvui-kit/adapter-solidtv/image";
import { AvatarGroup, Box, Input } from "@tvui-kit/component";

createRendererWith([image]).render(() => (
  <Box direction="column">
    <Input label="Name" />
    <AvatarGroup items={[{ name: "Ada" }, { name: "Grace", src: "grace.jpg" }]} limit={3} />
  </Box>
));
