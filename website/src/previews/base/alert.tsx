// Live versions of the examples on docs/base/alert.
import { createSignal } from "solid-js";
import { Alert, AlertAction, Box, Button, List, Text } from "@tvui-kit/base";
import { useLook, usePalette, type Palette } from "./look";

const label = (p: Palette, text: string) => (
  <Text fontSize={28} color={p.text}>
    {text}
  </Text>
);

/** A message with a Dismiss action; Back on it closes it too. */
export const usage = () => {
  const p = usePalette();
  const look = useLook(p);
  const [open, setOpen] = createSignal(true);
  return (
    <List orientation="vertical" gap={32} autofocus>
      <Box height={176}>
        <Alert
          open={open()}
          onOpenChange={setOpen}
          label="Update ready. Restart to install version 2.4."
          direction="column"
          align="start"
          gap={20}
          padding={28}
          width={760}
          color={p.panel}
          border={{ width: 2, color: p.line }}
          radius={12}
        >
          <Text fontSize={28} color={p.text}>
            Update ready. Restart to install version 2.4.
          </Text>
          <List gap={16} autofocus>
            <AlertAction label="Restart" closes width={180} height={56} style={look}>
              {label(p, "Restart")}
            </AlertAction>
            <AlertAction label="Later" closes width={180} height={56} style={look}>
              {label(p, "Later")}
            </AlertAction>
          </List>
        </Alert>
      </Box>
      <Button label="Show again" onPress={() => setOpen(true)} width={240} height={56} style={look}>
        {label(p, "Show again")}
      </Button>
    </List>
  );
};

/** Closes by itself after 4 seconds; focus on its action pauses the countdown. */
export const duration = () => {
  const p = usePalette();
  const look = useLook(p);
  const [open, setOpen] = createSignal(false);
  return (
    <List orientation="vertical" gap={32} autofocus>
      <Button label="Save" onPress={() => setOpen(true)} width={240} height={56} style={look}>
        {label(p, "Save")}
      </Button>
      <Box height={104}>
        <Alert
          open={open()}
          onOpenChange={setOpen}
          duration={4000}
          label="Saved to your list"
          direction="row"
          align="center"
          gap={24}
          padding={[16, 24]}
          color={p.panel}
          border={{ width: 2, color: p.line }}
          radius={12}
        >
          <Text fontSize={28} color={p.text}>
            Saved to your list
          </Text>
          <AlertAction label="Undo" closes width={140} height={56} style={look}>
            {label(p, "Undo")}
          </AlertAction>
        </Alert>
      </Box>
    </List>
  );
};
