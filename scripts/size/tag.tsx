// The styled Input and a filter tag: the Tag module (its check and × icons need the image extension).
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { image } from "@tvui-kit/adapter-solidtv/image";
import { Box, Input, Tag } from "@tvui-kit/component";

createRendererWith([image]).render(() => (
  <Box direction="column">
    <Input label="Name" />
    <Tag defaultPressed>Drama</Tag>
  </Box>
));
