// Live versions of the examples on docs/component/alert.
import { createSignal } from "solid-js";
import { Alert, Box, Button, List } from "@tvui-kit/component";

export const usage = () => (
  <Alert variant="info" title="New episodes">
    Season 2 of The Expanse is now available.
  </Alert>
);

export const variants = () => (
  <Box direction="column" gap={24}>
    <Alert>Downloads continue while the TV is off.</Alert>
    <Alert variant="info">Subtitles are available in 12 languages.</Alert>
    <Alert variant="success">Your profile was saved.</Alert>
    <Alert variant="warning">Storage almost full.</Alert>
    <Alert variant="error">Could not connect to the server.</Alert>
  </Box>
);

export const title = () => (
  <Alert variant="warning" title="Storage almost full">
    Free up space to keep recording your shows.
  </Alert>
);

export const actions = () => {
  const [open, setOpen] = createSignal(true);
  return (
    <List orientation="vertical" gap={32} autofocus>
      <Box height={232}>
        <Alert
          open={open()}
          onOpenChange={setOpen}
          variant="error"
          title="Payment failed"
          actions={[{ label: "Retry", closes: true }, { label: "Update card", closes: true }]}
          closable
          autofocus
        >
          Check your card details, or use another card.
        </Alert>
      </Box>
      <Button variant="secondary" onPress={() => setOpen(true)}>
        Show again
      </Button>
    </List>
  );
};

export const banner = () => (
  <Alert banner variant="info" actions={[{ label: "Details" }]} closable autofocus>
    Service maintenance tonight from 2:00 to 4:00.
  </Alert>
);

export const duration = () => {
  const [open, setOpen] = createSignal(false);
  return (
    <List orientation="vertical" gap={32} autofocus>
      <Button onPress={() => setOpen(true)}>Add to list</Button>
      <Box height={120}>
        <Alert open={open()} onOpenChange={setOpen} variant="success" duration={4000} actions={[{ label: "Undo", closes: true }]} width={720}>
          Added to your list.
        </Alert>
      </Box>
    </List>
  );
};

export const sizes = () => (
  <Box direction="column" gap={24}>
    <Alert size="sm" variant="info" title="Small">
      For a side panel.
    </Alert>
    <Alert size="md" variant="info" title="Medium">
      The default.
    </Alert>
    <Alert size="lg" variant="info" title="Large">
      For a message across the screen.
    </Alert>
  </Box>
);

export const icons = () => (
  <Box direction="column" gap={24}>
    <Alert variant="success" icon="°">
      The temperature sensor is connected.
    </Alert>
    <Alert variant="success" icon={false}>
      No icon: the frame's color carries the variant.
    </Alert>
  </Box>
);
