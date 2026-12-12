// Live version of the example on docs/base/notification.
import { Box, Button, Text, Toaster, createToaster } from "@tvui-kit/base";
import { useLook, usePalette } from "./look";
import { useOverlayKit } from "./overlay-kit";

export const usage = () => {
  const p = usePalette();
  const look = useLook(p);
  const { body, label } = useOverlayKit(p);
  const toaster = createToaster({ placement: "top-right" });
  let count = 0;
  return (
    <Box direction="column">
      <Button autofocus label="Notify" onPress={() => toaster.show({ message: `Notification ${++count}` })} width={240} height={64} style={look}>
        <Text {...label}>Notify</Text>
      </Button>
      <Toaster
        toaster={toaster}
        width={480}
        render={(toast, control) => (
          <Box width={480} padding={24} radius={12} color={p.fill} direction="column" align="start" gap={8}>
            <Text {...label}>{toast.message ?? ""}</Text>
            <Text {...body}>{control.left() === null ? "" : `${Math.ceil(control.left()! / 1000)} s left`}</Text>
          </Box>
        )}
      />
    </Box>
  );
};
