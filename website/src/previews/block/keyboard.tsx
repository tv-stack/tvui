// Live versions of the examples on docs/block/keyboard.
import { createSignal } from "solid-js";
import { Box, Text, useTheme } from "@tvui-kit/component";
import { OnScreenKeyboard } from "@tvui-kit/block/keyboard";

export const usage = () => {
  const theme = useTheme();
  const [text, setText] = createSignal("");
  return (
    <Box direction="column" gap={24}>
      <Text fontSize={theme.typography.lg.fontSize} color={theme.colors.foreground}>{`${text()}|`}</Text>
      <OnScreenKeyboard autofocus onInput={(c) => setText((t) => t + c)} onDelete={() => setText((t) => t.slice(0, -1))} onClear={() => setText("")} />
    </Box>
  );
};
