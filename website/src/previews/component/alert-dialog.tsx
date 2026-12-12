// Live versions of the examples on docs/component/alert-dialog.
import { createSignal, onCleanup } from "solid-js";
import { AlertDialog, Box, Button, List } from "@tvui-kit/component";
import { Caption, StatusMark } from "../shared/overlays";

export const usage = () => {
  const [result, setResult] = createSignal("No answer yet");
  return (
    <Box direction="column" gap={24}>
      <AlertDialog
        defaultOpen
        title="Restart the app?"
        description="Playback stops while the app restarts."
        confirmLabel="Restart"
        onConfirm={() => void setResult("Restarted")}
        onCancel={() => setResult("Cancelled")}
        trigger={(d) => (
          <Button autofocus onPress={d.open}>
            Restart
          </Button>
        )}
      />
      <Caption>{result()}</Caption>
    </Box>
  );
};

export const destructive = () => (
  <AlertDialog
    title="Delete this profile?"
    description="Its watch history, list and settings are deleted. This cannot be undone."
    variant="danger"
    confirmLabel="Delete profile"
    icon={<StatusMark glyph="!" />}
    trigger={(d) => (
      <Button autofocus variant="danger" onPress={d.open}>
        Delete profile
      </Button>
    )}
  />
);

export const notice = () => (
  <AlertDialog
    title="Download complete"
    description="The episode is ready to watch offline."
    cancelLabel={false}
    confirmLabel="OK"
    trigger={(d) => (
      <Button autofocus onPress={d.open}>
        Show notice
      </Button>
    )}
  />
);

export const async = () => {
  const [status, setStatus] = createSignal("Signed in");
  return (
    <Box direction="column" gap={24}>
      <AlertDialog
        title="Sign out everywhere?"
        description="Every device signed in to this account is signed out."
        variant="danger"
        confirmLabel="Sign out"
        onConfirm={() => new Promise<void>((done) => setTimeout(() => (setStatus("Signed out on all devices"), done()), 1500))}
        trigger={(d) => (
          <Button autofocus onPress={d.open}>
            Sign out everywhere
          </Button>
        )}
      />
      <Caption>{status()}</Caption>
    </Box>
  );
};

export const focusConfirm = () => (
  <AlertDialog
    title="Update available"
    description="Version 4.2 fixes playback on some 4K streams. The app restarts after the update."
    confirmLabel="Update now"
    cancelLabel="Later"
    focusConfirm
    trigger={(d) => (
      <Button autofocus onPress={d.open}>
        Check for updates
      </Button>
    )}
  />
);

export const sessionTimeout = () => {
  const [open, setOpen] = createSignal(false);
  const [left, setLeft] = createSignal(30);
  let timer: ReturnType<typeof setInterval> | undefined;
  const start = () => {
    setLeft(30);
    setOpen(true);
    clearInterval(timer);
    timer = setInterval(() => {
      setLeft((s) => s - 1);
      if (left() <= 0) {
        clearInterval(timer);
        setOpen(false);
      }
    }, 1000);
  };
  onCleanup(() => clearInterval(timer));
  return (
    <Box direction="column">
      <Button autofocus onPress={start}>
        Simulate inactivity
      </Button>
      <AlertDialog
        open={open()}
        onOpenChange={(o) => (setOpen(o), o || clearInterval(timer))}
        closeOnBack={false}
        title="Are you still watching?"
        description={`Playback pauses in ${left()} seconds.`}
        confirmLabel="Keep watching"
        cancelLabel="Stop"
        focusConfirm
      />
    </Box>
  );
};

export const options = () => (
  <List gap={24} autofocus>
    <AlertDialog
      title="Leave the party?"
      description="Back is ignored: choose an answer."
      closeOnBack={false}
      confirmLabel="Leave"
      trigger={(d) => <Button onPress={d.open}>Back ignored</Button>}
    />
    <AlertDialog
      title="Clear search history?"
      description="A press outside cancels, and there is a close button."
      closeOnPressOutside
      closeButton
      confirmLabel="Clear"
      trigger={(d) => <Button onPress={d.open}>Outside press cancels</Button>}
    />
  </List>
);
