// Live version of the example on docs/base/button.
import { Button, Text } from "@tvui-kit/base";

export const usage = () => (
  <Button
    autofocus
    label="Play"
    onPress={() => console.log("play")}
    width={240}
    height={64}
    direction="row"
    justify="center"
    align="center"
    style={{ color: "#262626ff", alpha: 1, $focus: { color: "#3b82f6ff" }, $disabled: { alpha: 0.4 } }}
  >
    <Text fontSize={30} color="#fafafaff">
      Play
    </Text>
  </Button>
);
