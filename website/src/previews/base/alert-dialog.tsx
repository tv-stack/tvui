// Live version of the example on docs/base/alert-dialog.
import { createSignal } from "solid-js";
import { AlertDialog, Box, Button, List, Text, useOverlay } from "@tvui-kit/base";
import { useLook, usePalette } from "./look";
import { useOverlayKit } from "./overlay-kit";

function Answer(props: { children: string; onPress: () => void; autofocus?: boolean }) {
  const dialog = useOverlay();
  const p = usePalette();
  const look = useLook(p);
  const { label } = useOverlayKit(p);
  return (
    <Button autofocus={props.autofocus} label={props.children} onPress={() => (props.onPress(), dialog.close())} width={240} height={64} style={look}>
      <Text {...label}>{props.children}</Text>
    </Button>
  );
}

export const usage = () => {
  const p = usePalette();
  const look = useLook(p);
  const { body, heading, label, panel } = useOverlayKit(p);
  const [answer, setAnswer] = createSignal("No answer yet");
  return (
    <Box direction="column" gap={24}>
      <AlertDialog
        title="Delete this profile?"
        description="Its watch history and lists are removed."
        width={760}
        {...panel}
        onClose={(reason) => reason !== "close" && setAnswer(`Dismissed (${reason})`)}
        trigger={(dialog) => (
          <Button autofocus label="Delete profile" onPress={dialog.open} width={320} height={64} style={look}>
            <Text {...label}>Delete profile</Text>
          </Button>
        )}
      >
        <Text {...heading}>Delete this profile?</Text>
        <Text {...body} width={680}>
          Its watch history and lists are removed.
        </Text>
        <List gap={24}>
          <Answer autofocus onPress={() => setAnswer("Kept")}>
            Cancel
          </Answer>
          <Answer onPress={() => setAnswer("Deleted")}>Delete</Answer>
        </List>
      </AlertDialog>
      <Text {...body}>{answer()}</Text>
    </Box>
  );
};
