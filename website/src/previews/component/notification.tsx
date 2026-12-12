// Live versions of the examples on docs/component/notification.
import { createSignal, onCleanup } from "solid-js";
import { Box, Button, List, Text, Toaster, createToaster, useTheme, type ToastPlacement } from "@tvui-kit/component";

export const usage = () => {
  const toaster = createToaster();
  return (
    <Box direction="column">
      <Button autofocus onPress={() => toaster.show("Added to My list")}>
        Add to My list
      </Button>
      <Toaster toaster={toaster} />
    </Box>
  );
};

export const types = () => {
  const toaster = createToaster();
  return (
    <Box direction="column">
      <List gap={24} autofocus>
        <Button variant="secondary" onPress={() => toaster.info("A new episode is out.")}>
          info
        </Button>
        <Button variant="secondary" onPress={() => toaster.success("Download complete.")}>
          success
        </Button>
        <Button variant="secondary" onPress={() => toaster.warning("The connection is slow.")}>
          warning
        </Button>
        <Button variant="secondary" onPress={() => toaster.error("Playback failed. Try again.")}>
          error
        </Button>
      </List>
      <Toaster toaster={toaster} />
    </Box>
  );
};

export const title = () => {
  const toaster = createToaster();
  return (
    <Box direction="column">
      <Button
        autofocus
        onPress={() => toaster.success("Season 2 is ready to watch offline.", { title: "Download complete" })}
      >
        Show
      </Button>
      <Toaster toaster={toaster} />
    </Box>
  );
};

export const duration = () => {
  const toaster = createToaster();
  return (
    <Box direction="column">
      <List gap={24} autofocus>
        <Button variant="secondary" onPress={() => toaster.show({ message: "Two seconds", duration: 2000 })}>
          2 s
        </Button>
        <Button variant="secondary" onPress={() => toaster.show({ message: "Five seconds (default)" })}>
          5 s
        </Button>
        <Button variant="secondary" onPress={() => toaster.warning("Stays until closed", { duration: false })}>
          Until closed
        </Button>
      </List>
      <Toaster toaster={toaster} />
    </Box>
  );
};

export const placement = () => {
  const toaster = createToaster({ max: 2 });
  const places: ToastPlacement[] = ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"];
  return (
    <Box direction="column">
      <List gap={16} autofocus>
        {places.map((p) => (
          <Button size="sm" variant="secondary" onPress={() => toaster.show({ message: p, placement: p })}>
            {p}
          </Button>
        ))}
      </List>
      <Toaster toaster={toaster} />
    </Box>
  );
};

export const action = () => {
  const toaster = createToaster();
  const [count, setCount] = createSignal(3);
  return (
    <Box direction="column" gap={24}>
      <Button
        autofocus
        onPress={() => {
          setCount((c) => c - 1);
          toaster.show({ message: "Removed from Continue watching", action: { label: "Undo", onPress: () => void setCount((c) => c + 1) } });
        }}
      >
        Remove
      </Button>
      <Text fontSize={26} color="#a3a3a3ff">{`Titles: ${count()}`}</Text>
      <Toaster toaster={toaster} />
    </Box>
  );
};

export const focus = () => {
  const toaster = createToaster();
  const [answer, setAnswer] = createSignal("No answer");
  return (
    <Box direction="column" gap={24}>
      <Button
        autofocus
        onPress={() =>
          toaster.show({
            title: "Continue on this TV?",
            message: "You were watching on your phone.",
            duration: 10000,
            focus: true,
            action: { label: "Continue", onPress: () => void setAnswer("Continued") },
            onDismiss: (reason) => reason !== "user" && setAnswer(`Dismissed (${reason})`),
          })
        }
      >
        Ask
      </Button>
      <Text fontSize={26} color="#a3a3a3ff">
        {answer()}
      </Text>
      <Toaster toaster={toaster} />
    </Box>
  );
};

export const clickable = () => {
  const toaster = createToaster();
  const [opened, setOpened] = createSignal("");
  return (
    <Box direction="column" gap={24}>
      <Button
        autofocus
        onPress={() => toaster.info("Tap or click to open it.", { title: "New episode", onPress: () => setOpened("Opened the episode") })}
      >
        Notify
      </Button>
      <Text fontSize={26} color="#a3a3a3ff">
        {opened()}
      </Text>
      <Toaster toaster={toaster} />
    </Box>
  );
};

export const progress = () => {
  const toaster = createToaster();
  let timer: ReturnType<typeof setInterval> | undefined;
  onCleanup(() => clearInterval(timer));
  const start = () => {
    let p = 0;
    const id = toaster.show({ id: "download", title: "Downloading Episode 4", message: "0%", progress: 0, duration: false, dismissible: false });
    clearInterval(timer);
    timer = setInterval(() => {
      p = Math.min(1, p + 0.1);
      if (p < 1) toaster.update(id, { progress: p, message: `${Math.round(p * 100)}%` });
      else {
        clearInterval(timer);
        toaster.update(id, { type: "success", title: "Episode 4 downloaded", message: "Ready to watch offline.", progress: undefined, duration: 4000, dismissible: true });
      }
    }, 500);
  };
  return (
    <Box direction="column">
      <Button autofocus onPress={start}>
        Download
      </Button>
      <Toaster toaster={toaster} />
    </Box>
  );
};

export const custom = () => {
  const toaster = createToaster({ placement: "bottom-center" });
  const theme = useTheme();
  return (
    <Box direction="column">
      <Button autofocus onPress={() => toaster.show({ message: "Volume 42" })}>
        Volume
      </Button>
      <Toaster
        toaster={toaster}
        width={360}
        render={(toast) => (
          <Box direction="row" justify="center" align="center" width={360} padding={[16, 24]} radius={theme.radius.full} color={theme.colors.foreground}>
            <Text fontSize={theme.typography.md.fontSize} color={theme.colors.background}>
              {toast.message ?? ""}
            </Text>
          </Box>
        )}
      />
    </Box>
  );
};
