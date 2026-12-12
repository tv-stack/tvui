// Live versions of the examples on docs/base/skeleton.
import { For, Show, createSignal, onCleanup } from "solid-js";
import { Box, Button, List, Skeleton, Text } from "@tvui-kit/base";
import { look } from "./look";

const fill = "#262626ff";

export const usage = () => (
  <Box direction="row" gap={40} align="center">
    <Skeleton width={120} height={120} radius={60} color={fill} />
    <Box direction="column" gap={20}>
      <Skeleton width={520} height={32} radius={8} color={fill} />
      <Skeleton width={380} height={32} radius={8} color={fill} />
    </Box>
  </Box>
);

export const animations = () => (
  <Box direction="row" gap={40}>
    <Skeleton animation="pulse" width={360} height={200} radius={12} color={fill} />
    <Skeleton animation="shimmer" width={360} height={200} radius={12} color={fill} highlight="#ffffff1a" />
    <Skeleton animation="none" width={360} height={200} radius={12} color={fill} />
  </Box>
);

const titles = ["Dune", "Arrival", "Heat", "Alien", "Up"];

/** Focusable placeholders hold the rail's focus; the posters take it over when they arrive. */
export const rail = () => {
  const [loaded, setLoaded] = createSignal(false);
  // The placeholder that has focus when the posters arrive hands it to the poster in its place.
  const [focused, setFocused] = createSignal(-1);
  let timer = setTimeout(() => setLoaded(true), 2500);
  onCleanup(() => clearTimeout(timer));
  const reload = () => {
    setLoaded(false);
    clearTimeout(timer);
    timer = setTimeout(() => setLoaded(true), 2500);
  };
  return (
    <List orientation="vertical" gap={40} autofocus>
      <List gap={24}>
        <For each={titles}>
          {(title, i) => (
            <Show
              when={loaded()}
              fallback={
                <Skeleton
                  focusable
                  label={`Loading ${title}`}
                  onFocusChange={(on) => on && setFocused(i())}
                  width={200}
                  height={300}
                  style={{ color: fill, radius: 12, border: { width: 0, color: "#3b82f6ff" }, $focus: { border: { width: 4, color: "#3b82f6ff" } } }}
                />
              }
            >
              <Button autofocus={focused() === i()} label={title} width={200} height={300} style={look}>
                <Text fontSize={30} color="#fafafaff">
                  {title}
                </Text>
              </Button>
            </Show>
          )}
        </For>
      </List>
      <Button label="Reload" onPress={reload} onFocusChange={(on) => on && setFocused(-1)} width={240} height={64} style={look}>
        <Text fontSize={30} color="#fafafaff">
          Reload
        </Text>
      </Button>
    </List>
  );
};
