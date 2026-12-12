// Live versions of the examples on docs/base/list.
import { createSignal } from "solid-js";
import { Button, List, Text, VirtualList } from "@tvui-kit/base";
import { useLook, usePalette } from "./look";

const Item = (props: { label: string; width: number; height: number }) => {
  const p = usePalette();
  return (
    <Button label={props.label} width={props.width} height={props.height} style={useLook(p)}>
      <Text fontSize={30} color={p.text}>
        {props.label}
      </Text>
    </Button>
  );
};

export const usage = () => (
  <List orientation="vertical" gap={64} autofocus>
    <List gap={24} scroll="auto">
      <Item label="Home" width={200} height={64} />
      <Item label="Movies" width={200} height={64} />
      <Item label="Series" width={200} height={64} />
    </List>
    <List orientation="vertical" selected={1} wrap>
      <Item label="Profile" width={400} height={64} />
      <Item label="Settings" width={400} height={64} />
    </List>
  </List>
);

const page = (from: number) => Array.from({ length: 20 }, (_, i) => ({ title: `Movie ${from + i + 1}` }));

export const virtual = () => {
  const [movies, setMovies] = createSignal(page(0));
  const loadMore = () => setMovies((list) => [...list, ...page(list.length)]);
  return (
    <VirtualList each={movies()} displaySize={6} bufferSize={2} gap={24} width={1680} onEndReached={loadMore} autofocus>
      {(movie) => <Item label={movie().title} width={240} height={360} />}
    </VirtualList>
  );
};
