// Live versions of the examples on docs/base/alert.
import { createSignal } from "solid-js";
import { Alert, AlertAction, Box, Button, List, Text } from "@tvui-kit/base";
import { look } from "./look";

const label = (text: string) => (
  <Text fontSize={28} color="#fafafaff">
    {text}
  </Text>
);

/** A message with a Dismiss action; Back on it closes it too. */
export const usage = () => {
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
          color="#171717ff"
          border={{ width: 2, color: "#404040ff" }}
          radius={12}
        >
          <Text fontSize={28} color="#fafafaff">
            Update ready. Restart to install version 2.4.
          </Text>
          <List gap={16} autofocus>
            <AlertAction label="Restart" closes width={180} height={56} style={look}>
              {label("Restart")}
            </AlertAction>
            <AlertAction label="Later" closes width={180} height={56} style={look}>
              {label("Later")}
            </AlertAction>
          </List>
        </Alert>
      </Box>
      <Button label="Show again" onPress={() => setOpen(true)} width={240} height={56} style={look}>
        {label("Show again")}
      </Button>
    </List>
  );
};

/** Closes by itself after 4 seconds; focus on its action pauses the countdown. */
export const duration = () => {
  const [open, setOpen] = createSignal(false);
  return (
    <List orientation="vertical" gap={32} autofocus>
      <Button label="Save" onPress={() => setOpen(true)} width={240} height={56} style={look}>
        {label("Save")}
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
          color="#171717ff"
          border={{ width: 2, color: "#404040ff" }}
          radius={12}
        >
          <Text fontSize={28} color="#fafafaff">
            Saved to your list
          </Text>
          <AlertAction label="Undo" closes width={140} height={56} style={look}>
            {label("Undo")}
          </AlertAction>
        </Alert>
      </Box>
    </List>
  );
};
