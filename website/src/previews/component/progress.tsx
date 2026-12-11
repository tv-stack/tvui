// Live versions of the examples on docs/component/progress.
import { Box, Button, List, Progress, ProgressCircle, Text } from "@tvui-kit/component";
import { createTicker } from "../ticker";

export const usage = () => <Progress label="Downloading update" value={45} showValue />;

export const download = () => {
  const download = createTicker();
  return (
    <List orientation="vertical" gap={40} autofocus>
      <Progress label="Downloading update" value={download.value()} showValue announceEvery={0.25} />
      <Button variant="secondary" onPress={download.toggle}>
        {download.running() ? "Pause" : "Resume"}
      </Button>
    </List>
  );
};

export const sizes = () => (
  <Box direction="column" gap={40}>
    <Progress size="sm" value={30} />
    <Progress size="md" value={55} />
    <Progress size="lg" value={80} />
  </Box>
);

export const colors = () => (
  <Box direction="column" gap={40}>
    <Progress label="Storage" value={92} showValue color="#dc2626ff" />
    <Progress label="Signal" value={70} showValue color="#22c55eff" />
  </Box>
);

export const valueText = () => {
  const install = createTicker(1, 500, 10);
  return <Progress label="Installing apps" value={install.value()} max={10} showValue valueText={(v) => `${v} of 10`} />;
};

export const buffer = () => {
  const playback = createTicker(1, 200, 100, 20);
  return <Progress value={playback.value()} buffer={Math.min(100, playback.value() + 30)} size="sm" width={1400} color="#ef4444ff" />;
};

export const steps = () => {
  const story = createTicker(1, 60);
  return <Progress value={story.value()} steps={5} size="sm" width={1200} />;
};

export const indeterminate = () => <Progress label="Connecting to the network" indeterminate />;

export const circle = () => {
  const upload = createTicker(1, 80);
  return (
    <Box direction="row" gap={64} align="center">
      <ProgressCircle size="sm" value={upload.value()} />
      <ProgressCircle size="md" value={upload.value()} />
      <ProgressCircle size="lg" value={upload.value()} showValue />
      <ProgressCircle size="md" indeterminate />
    </Box>
  );
};

export const circleInline = () => {
  const sync = createTicker(1, 120);
  return (
    <Box direction="row" gap={24} align="center">
      <ProgressCircle size={40} dots={10} value={sync.value()} label="Syncing" />
      <Text fontSize={30} color="#a3a3a3ff">{`Syncing watch history, ${sync.value()}%`}</Text>
    </Box>
  );
};
