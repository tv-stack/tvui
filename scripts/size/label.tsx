// The styled Input and a Label with a highlight: the Label module, no images.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Box, Input, Label } from "@tvui-kit/component";

createRenderer().render(() => (
  <Box direction="column">
    <Label required secondary="(optional)" highlight="na">
      Name
    </Label>
    <Input />
  </Box>
));
