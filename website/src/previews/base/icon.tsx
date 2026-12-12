// Live versions of the examples on docs/base/icon.
import { Box, Icon } from "@tvui-kit/base";
import { heart, loaderCircle, play, star } from "@tvui-kit/base/icons";
import { usePalette } from "./look";

export const usage = () => {
  const p = usePalette();
  return (
    <Box direction="row" gap={40} align="center">
      <Icon icon={play} size={48} color={p.text} />
      <Icon icon={heart} size={48} color="#ef4444ff" fill />
      <Icon icon={star} size={48} color="#facc15ff" strokeWidth={1.5} />
      <Icon icon={loaderCircle} size={48} color={p.subtle} spin={800} />
    </Box>
  );
};
