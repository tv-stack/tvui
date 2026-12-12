// Live versions of the examples on docs/component/empty.
import { Box, Empty } from "@tvui-kit/component";

export const usage = () => (
  <Empty
    icon="?"
    title="No results"
    description="Try another word, or browse the categories."
    actions={[{ label: "Search again" }, { label: "Browse" }]}
    autofocus
  />
);

export const appearances = () => (
  <Box direction="row" gap={32}>
    <Empty size="sm" width={440} icon="+" title="Plain" description="No frame." />
    <Empty size="sm" width={440} appearance="outline" icon="+" title="Outline" description="A border." />
    <Empty size="sm" width={440} appearance="filled" icon="+" title="Filled" description="The surface color." />
  </Box>
);

export const sizes = () => (
  <Box direction="row" gap={48} align="end">
    <Empty size="sm" width={360} icon="!" title="Small" />
    <Empty size="md" width={440} icon="!" title="Medium" />
    <Empty size="lg" width={520} icon="!" title="Large" />
  </Box>
);

export const start = () => (
  <Empty
    align="start"
    title="Your list is empty"
    description="Add shows and films to watch them later."
    actions={[{ label: "Browse films" }, { label: "Browse shows" }]}
    actionsOrientation="vertical"
    autofocus
  />
);

export const media = () => (
  <Empty
    media={<Box width={320} height={180} radius={12} color="#3b82f633" />}
    title="Nothing recorded yet"
    description="Press Record while watching live TV."
    appearance="filled"
    width={720}
  />
);
