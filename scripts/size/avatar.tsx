// The styled Input and an avatar group: the Avatar module (with Image and Icon), and the image extension.
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { image } from "@tv-ui/adapter-solidtv/image";
import { AvatarGroup, Box, Input } from "@tv-ui/component";

createRendererWith([image]).render(() => (
  <Box direction="column">
    <Input label="Name" />
    <AvatarGroup items={[{ name: "Ada" }, { name: "Grace", src: "grace.jpg" }]} limit={3} />
  </Box>
));
