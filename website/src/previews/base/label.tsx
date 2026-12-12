// Live versions of the examples on docs/base/label.
import { Box, Label } from "@tvui-kit/base";
import { usePalette } from "./look";

export const usage = () => {
  const p = usePalette();
  return (
    <Box direction="column" gap={24}>
      <Label textColor={p.text} secondaryColor={p.subtle} requiredColor="#ef4444ff" required secondary="(work or personal)">
        Email
      </Label>
      <Label textColor={p.text} highlight="exp" highlightBackground="#3b82f688">
        The Expanse: Expedition
      </Label>
      <Label textColor={p.subtle} width={600} maxLines={2} fontSize={26}>
        A marine biologist and her daughter follow a pod of humpback whales across the Pacific, over one long year at sea.
      </Label>
    </Box>
  );
};
