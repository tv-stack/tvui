// Live versions of the examples on docs/component/skeleton.
import { For, Show, createSignal, onCleanup } from "solid-js";
import { Box, Button, List, Skeleton, SkeletonText, Text } from "@tvui-kit/component";

export const usage = () => <Skeleton width={480} height={270} />;

export const shapes = () => (
  <Box direction="row" gap={48} align="center">
    <Skeleton shape="circle" width={120} />
    <Skeleton width={320} height={180} />
    <Skeleton shape="text" width={360} />
  </Box>
);

export const text = () => <SkeletonText lines={4} width={800} />;

export const card = () => (
  <Box direction="row" gap={32} align="center" padding={32} radius={20} color="#171717ff">
    <Skeleton shape="circle" width={120} variant="subtle" />
    <Box direction="column" gap={16}>
      <Skeleton shape="text" size="lg" width={420} variant="subtle" />
      <SkeletonText lines={2} size="sm" width={520} variant="subtle" />
    </Box>
  </Box>
);

export const shimmer = () => (
  <Box direction="row" gap={32}>
    <Skeleton animation="shimmer" width={320} height={180} />
    <Skeleton animation="shimmer" width={320} height={180} />
    <Skeleton animation="shimmer" width={320} height={180} />
  </Box>
);

const titles = ["Dune", "Arrival", "Heat", "Alien"];

/** A rail of focusable placeholders: the remote moves along them, and the posters take the focus over. */
export const rail = () => {
  const [loaded, setLoaded] = createSignal(false);
  const [focused, setFocused] = createSignal(-1);
  let timer = setTimeout(() => setLoaded(true), 3000);
  onCleanup(() => clearTimeout(timer));
  const reload = () => {
    setLoaded(false);
    clearTimeout(timer);
    timer = setTimeout(() => setLoaded(true), 3000);
  };
  return (
    <List orientation="vertical" gap={40} autofocus>
      <List gap={32}>
        <For each={titles}>
          {(title, i) => (
            <Show
              when={loaded()}
              fallback={<Skeleton focusable label={`Loading ${title}`} width={240} height={135} onFocusChange={(on) => on && setFocused(i())} />}
            >
              <Button autofocus={focused() === i()} variant="secondary" width={240}>
                {title}
              </Button>
            </Show>
          )}
        </For>
      </List>
      <Button variant="ghost" onPress={reload} onFocusChange={(on) => on && setFocused(-1)}>
        Reload
      </Button>
    </List>
  );
};

export const loaded = () => {
  const [ready, setReady] = createSignal(false);
  const timer = setInterval(() => setReady((r) => !r), 2500);
  onCleanup(() => clearInterval(timer));
  return (
    <Box width={800} height={160}>
      <Show when={ready()} fallback={<SkeletonText lines={3} width={800} />}>
        <Text fontSize={30} lineHeight={40} width={800} color="#fafafaff">
          A desert planet, a noble family, and a spice that everyone wants. The first part of the story, on the big screen.
        </Text>
      </Show>
    </Box>
  );
};
