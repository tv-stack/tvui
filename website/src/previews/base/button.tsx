// Live version of the example on docs/base/button.
import { Button, Text } from "@tvui-kit/base";
import { usePalette } from "./look";

export const usage = () => {
  const p = usePalette();
  return (
    <Button
      autofocus
      label="Play"
      onPress={() => console.log("play")}
      width={240}
      height={64}
      direction="row"
      justify="center"
      align="center"
      style={{
        color: p.fill,
        alpha: 1,
        $focus: { color: p.accent },
        $disabled: { alpha: 0.4 },
      }}
    >
      <Text fontSize={30} color={p.text}>
        Play
      </Text>
    </Button>
  );
};
