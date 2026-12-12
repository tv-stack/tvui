// The styled Input and an Image: the Image module, and the adapter's image extension.
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { image } from "@tv-ui/adapter-solidtv/image";
import { Box, Image, Input } from "@tv-ui/component";

createRendererWith([image]).render(() => (
  <Box direction="column">
    <Input label="Name" />
    <Image src="poster.jpg" alt="Poster" width={320} height={180} />
  </Box>
));
