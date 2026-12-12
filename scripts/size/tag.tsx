// The styled Input and a filter tag: the Tag module (its check and × icons need the image extension).
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { image } from "@tv-ui/adapter-solidtv/image";
import { Box, Input, Tag } from "@tv-ui/component";

createRendererWith([image]).render(() => (
  <Box direction="column">
    <Input label="Name" />
    <Tag defaultPressed>Drama</Tag>
  </Box>
));
