// Live versions of the examples on docs/base/grid-layout.
import { createSignal } from "solid-js";
import { Box, GridItem, GridLayout, List, Button, Text, type GridArea } from "@tvui-kit/base";
import { gridEditor } from "@tvui-kit/base/grid-layout/edit";
import { look } from "./look";

const tile = { ...look, $pressed: { color: "#1e3a8aff" } } as const;

const areas: GridArea[] = [
  { id: "a", col: 0, row: 0, colSpan: 2, rowSpan: 2 },
  { id: "b", col: 2, row: 0 },
  { id: "c", col: 3, row: 0 },
  { id: "d", col: 2, row: 1, colSpan: 2 },
];
const names: Record<string, string> = { a: "Now playing", b: "Weather", c: "Clock", d: "News" };

function Tiles() {
  return (
    <>
      {Object.keys(names).map((id) => (
        <GridItem id={id} label={names[id]} style={tile}>
          <Text fontSize={30} color="#fafafaff">{names[id]!}</Text>
        </GridItem>
      ))}
    </>
  );
}

export const usage = () => (
  <GridLayout cols={4} width={1200} rowHeight={240} gap={24} defaultAreas={areas} autofocus>
    <Tiles />
  </GridLayout>
);

export const editing = () => {
  const [layout, setLayout] = createSignal(areas);
  const [edit, setEdit] = createSignal(true);
  return (
    <List orientation="vertical" gap={32} autofocus>
      <Button style={{ ...look, width: 280, height: 64 }} onPress={() => setEdit((e) => !e)}>
        <Text fontSize={30} color="#fafafaff">{edit() ? "Done" : "Edit layout"}</Text>
      </Button>
      <GridLayout
        cols={4}
        width={1200}
        rowHeight={200}
        gap={24}
        areas={layout()}
        onAreasChange={setLayout}
        editor={gridEditor()}
        editing={edit()}
        placeholder={(r) => <Box x={r.x} y={r.y} width={r.width} height={r.height} radius={12} color="#3b82f64d" />}
      >
        <Tiles />
      </GridLayout>
    </List>
  );
};
