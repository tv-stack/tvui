// Live versions of the examples on docs/component/shimmer.
import { Show, createSignal, onCleanup } from "solid-js";
import { Box, Button, List, Shimmer, Text } from "@tvui-kit/component";

export const usage = () => <Shimmer>Thinking…</Shimmer>;

export const sizes = () => (
  <Box direction="column" gap={32}>
    <Shimmer size="sm">Indexing files…</Shimmer>
    <Shimmer size="md">Generating subtitles…</Shimmer>
    <Shimmer size="lg">Preparing your recap…</Shimmer>
  </Box>
);

export const options = () => (
  <Box direction="column" gap={32}>
    <Shimmer highlightColor="#3b82f6ff">Syncing with your phone…</Shimmer>
    <Shimmer reverse period={3000} spread={0.5}>
      Right to left, broad and slow…
    </Shimmer>
    <Shimmer once>Swept once, then still</Shimmer>
  </Box>
);

/** An assistant that thinks, then answers; OK asks again. */
export const assistant = () => {
  const [thinking, setThinking] = createSignal(true);
  let timer = setTimeout(() => setThinking(false), 3000);
  onCleanup(() => clearTimeout(timer));
  const ask = () => {
    setThinking(true);
    clearTimeout(timer);
    timer = setTimeout(() => setThinking(false), 3000);
  };
  return (
    <List orientation="vertical" gap={40} autofocus>
      <Box width={900} height={80}>
        <Show when={!thinking()} fallback={<Shimmer speak>Looking for something like Dune…</Shimmer>}>
          <Text fontSize={30} lineHeight={40} width={900} color="#fafafaff">
            Try Arrival, Blade Runner 2049 or Interstellar.
          </Text>
        </Show>
      </Box>
      <Button variant="secondary" onPress={ask}>
        Ask again
      </Button>
    </List>
  );
};
