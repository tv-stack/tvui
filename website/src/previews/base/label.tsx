// Live versions of the examples on docs/base/label.
import { Box, Label } from "@tvui-kit/base";

export const usage = () => (
  <Box direction="column" gap={24}>
    <Label textColor="#fafafaff" secondaryColor="#a3a3a3ff" requiredColor="#ef4444ff" required secondary="(work or personal)">
      Email
    </Label>
    <Label textColor="#fafafaff" highlight="exp" highlightBackground="#3b82f688">
      The Expanse: Expedition
    </Label>
    <Label textColor="#a3a3a3ff" width={600} maxLines={2} fontSize={26}>
      A marine biologist and her daughter follow a pod of humpback whales across the Pacific, over one long year at sea.
    </Label>
  </Box>
);
