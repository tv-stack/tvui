// Live versions of the examples on docs/component/grid-layout.
import { createSignal } from "solid-js";
import { Box, Button, GridItem, GridLayout, Image, List, Text, useTheme, type GridArea } from "@tvui-kit/component";
import { gridEditor } from "@tvui-kit/component/grid-layout/edit";
import { img } from "../assets";

function Line(props: { children: string; muted?: boolean }) {
  const theme = useTheme();
  return (
    <Text
      fontSize={theme.typography.sm.fontSize}
      lineHeight={theme.typography.sm.lineHeight}
      color={props.muted ? theme.colors.mutedForeground : theme.colors.surfaceForeground}
    >
      {props.children}
    </Text>
  );
}

const home: GridArea[] = [
  { id: "now", col: 0, row: 0, colSpan: 2, rowSpan: 2 },
  { id: "weather", col: 2, row: 0 },
  { id: "clock", col: 3, row: 0 },
  { id: "news", col: 2, row: 1, colSpan: 2 },
  { id: "apps", col: 0, row: 2, colSpan: 4 },
];

function Tiles(props: { onPress?: (title: string) => void }) {
  const press = (title: string) => () => props.onPress?.(title);
  return (
    <>
      <GridItem id="now" title="Now playing" onPress={press("Now playing")}>
        <Image src={img("forest-wide.jpg")} width={500} height={240} radius={12} />
      </GridItem>
      <GridItem id="weather" title="Weather" onPress={press("Weather")}>
        <Line>21° and clear</Line>
      </GridItem>
      <GridItem id="clock" title="Clock" onPress={press("Clock")}>
        <Line>20:45</Line>
      </GridItem>
      <GridItem id="news" title="News" onPress={press("News")}>
        <Line muted>Three new episodes tonight</Line>
      </GridItem>
      <GridItem id="apps" title="Apps" onPress={press("Apps")}>
        <Line muted>Movies · Music · Photos · Settings</Line>
      </GridItem>
    </>
  );
}

export const usage = () => {
  const [picked, setPicked] = createSignal("Press OK on a tile");
  const theme = useTheme();
  return (
    <Box direction="column" gap={24} width={1200}>
      <GridLayout cols={4} width={1200} rowHeight={170} defaultAreas={home} autofocus>
        <Tiles onPress={(t) => setPicked(`Opened ${t}`)} />
      </GridLayout>
      <Text fontSize={theme.typography.sm.fontSize} color={theme.colors.mutedForeground}>
        {picked()}
      </Text>
    </Box>
  );
};

export const editing = () => {
  const [areas, setAreas] = createSignal(home);
  const [edit, setEdit] = createSignal(true);
  return (
    <List orientation="vertical" gap={32} width={1200} autofocus>
      <Box direction="row" gap={24} height={56}>
        <Button variant="secondary" onPress={() => setEdit((e) => !e)}>
          {edit() ? "Done" : "Edit layout"}
        </Button>
        <Button variant="ghost" onPress={() => setAreas(home)}>
          Reset
        </Button>
      </Box>
      <GridLayout cols={4} width={1200} rowHeight={160} areas={areas()} onAreasChange={setAreas} editor={gridEditor()} editing={edit()}>
        <Tiles />
      </GridLayout>
    </List>
  );
};

const board: GridArea[] = [
  { id: "a", col: 0, row: 0, colSpan: 2, locked: true },
  { id: "b", col: 2, row: 0, colSpan: 2 },
  { id: "c", col: 0, row: 2, colSpan: 3 },
  { id: "d", col: 4, row: 1, colSpan: 2, minColSpan: 2, maxColSpan: 2 },
];

export const locked = () => {
  const [areas, setAreas] = createSignal(board);
  return (
    <GridLayout
      cols={6}
      width={1200}
      rowHeight={140}
      minRows={4}
      areas={areas()}
      onAreasChange={setAreas}
      editor={gridEditor({ compact: "none" })}
      editing
      autofocus
    >
      <GridItem id="a" title="Pinned">
        <Line muted>Locked: stays put</Line>
      </GridItem>
      <GridItem id="b" title="Free" />
      <GridItem id="c" title="Free, wide" />
      <GridItem id="d" title="Two wide">
        <Line muted>Always 2 columns</Line>
      </GridItem>
    </GridLayout>
  );
};
