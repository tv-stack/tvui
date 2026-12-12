// The styled Input and a carousel: the Carousel modules and their arithmetic (its chevrons need the image extension).
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { image } from "@tvui-kit/adapter-solidtv/image";
import { Box, Carousel, CarouselItem, Input } from "@tvui-kit/component";

createRendererWith([image]).render(() => (
  <Box direction="column">
    <Input label="Name" />
    <Carousel count={2} width={800} height={400} label="Featured">
      <CarouselItem index={0} />
      <CarouselItem index={1} />
    </Carousel>
  </Box>
));
