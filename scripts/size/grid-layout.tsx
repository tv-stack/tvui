// The styled Input and a grid layout that is shown and navigated: no editing code.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Box, GridItem, GridLayout, Input } from "@tvui-kit/component";

createRenderer().render(() => (
  <Box direction="column">
    <Input label="Name" />
    <GridLayout cols={4} width={1200} rowHeight={200} defaultAreas={[{ id: "a", col: 0, row: 0, colSpan: 2 }]}>
      <GridItem id="a" title="Weather" />
    </GridLayout>
  </Box>
));
