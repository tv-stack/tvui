// The styled Input and an editable grid layout: the grid editor and the core's grid editing on top.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Box, GridItem, GridLayout, Input } from "@tvui-kit/component";
import { gridEditor } from "@tvui-kit/component/grid-layout/edit";

createRenderer().render(() => (
  <Box direction="column">
    <Input label="Name" />
    <GridLayout cols={4} width={1200} rowHeight={200} defaultAreas={[{ id: "a", col: 0, row: 0, colSpan: 2 }]} editor={gridEditor()} editing>
      <GridItem id="a" title="Weather" />
    </GridLayout>
  </Box>
));
