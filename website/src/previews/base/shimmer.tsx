// Live versions of the examples on docs/base/shimmer.
import { Box, Shimmer } from "@tvui-kit/base";
import { usePalette } from "./look";

export const usage = () => {
  const p = usePalette();
  return (
    <Shimmer fontSize={40} lineHeight={52} color={p.subtle} highlightColor={p.text}>
      Thinking…
    </Shimmer>
  );
};

export const options = () => {
  const p = usePalette();
  return (
    <Box direction="column" gap={32}>
      <Shimmer fontSize={30} color={p.subtle} highlightColor={p.text} spread={0.15}>
        Narrow band: indexing your library…
      </Shimmer>
      <Shimmer fontSize={30} color={p.subtle} highlightColor={p.text} spreadPx={60} reverse period={3000}>
        Right to left, slower: syncing watch history…
      </Shimmer>
      <Shimmer fontSize={30} color={p.subtle} highlightColor={p.accent} width={700} lineHeight={40}>
        A wrapped label in the accent color: generating subtitles for this episode…
      </Shimmer>
      <Shimmer fontSize={30} color={p.subtle} highlightColor={p.text} animated={false}>
        Still: animated is false
      </Shimmer>
    </Box>
  );
};
