// Live versions of the examples on docs/component/spinner.
import { Show, createSignal, onCleanup } from "solid-js";
import { Box, Button, List, Spinner, Text } from "@tvui-kit/component";

export const usage = () => <Spinner label="Loading channels" speak />;

export const sizes = () => (
  <Box direction="row" gap={64} align="center">
    <Spinner size="sm" />
    <Spinner size="md" />
    <Spinner size="lg" />
    <Spinner size={120} />
  </Box>
);

export const shapes = () => (
  <Box direction="row" gap={64} align="center">
    <Spinner />
    <Spinner shape="dots" size="sm" />
    <Spinner color="#3b82f6ff" count={12} />
  </Box>
);

export const placement = () => (
  <Box direction="row" gap={120} align="center">
    <Spinner label="Loading" />
    <Spinner size="lg" label="Preparing your profile" labelPlacement="bottom" />
  </Box>
);

/** A screen that loads, then shows its content; OK loads it again. */
export const screen = () => {
  const [loading, setLoading] = createSignal(true);
  let timer = setTimeout(() => setLoading(false), 2500);
  onCleanup(() => clearTimeout(timer));
  const reload = () => {
    setLoading(true);
    clearTimeout(timer);
    timer = setTimeout(() => setLoading(false), 2500);
  };
  return (
    <Box width={1600} height={600} direction="row" justify="center" align="center">
      <Show
        when={!loading()}
        fallback={<Spinner size="lg" label="Loading your library" labelPlacement="bottom" speak />}
      >
        <List orientation="vertical" gap={32} align="center" autofocus>
          <Text fontSize={40} color="#fafafaff">
            Your library is ready
          </Text>
          <Button onPress={reload}>Load again</Button>
        </List>
      </Show>
    </Box>
  );
};
