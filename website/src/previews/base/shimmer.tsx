// Live versions of the examples on docs/base/shimmer.
import { Box, Shimmer } from "@tvui-kit/base";

export const usage = () => (
  <Shimmer fontSize={40} lineHeight={52} color="#a3a3a3ff" highlightColor="#fafafaff">
    Thinking…
  </Shimmer>
);

export const options = () => (
  <Box direction="column" gap={32}>
    <Shimmer fontSize={30} color="#a3a3a3ff" spread={0.15}>
      Narrow band: indexing your library…
    </Shimmer>
    <Shimmer fontSize={30} color="#a3a3a3ff" spreadPx={60} reverse period={3000}>
      Right to left, slower: syncing watch history…
    </Shimmer>
    <Shimmer fontSize={30} color="#a3a3a3ff" highlightColor="#3b82f6ff" width={700} lineHeight={40}>
      A wrapped label in the accent color: generating subtitles for this episode…
    </Shimmer>
    <Shimmer fontSize={30} color="#a3a3a3ff" animated={false}>
      Still: animated is false
    </Shimmer>
  </Box>
);
