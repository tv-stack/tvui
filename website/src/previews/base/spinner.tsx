// Live versions of the examples on docs/base/spinner.
import { Box, Spinner, Text, createLoop } from "@tvui-kit/base";

export const usage = () => (
  <Box direction="row" gap={80} align="center">
    <Spinner size={96} dot={{ color: "#fafafaff" }} label="Loading" speak />
    <Spinner shape="dots" size={24} dot={{ color: "#fafafaff" }} />
    <Spinner size={96} count={12} period={1400} dot={{ color: "#3b82f6ff" }} />
    <Spinner size={96} animated={false} dot={{ color: "#a3a3a3ff" }} />
  </Box>
);

export const inline = () => (
  <Box direction="row" gap={24} align="center">
    <Spinner size={40} dot={{ color: "#a3a3a3ff" }} />
    <Text fontSize={30} color="#a3a3a3ff">
      Loading channels…
    </Text>
  </Box>
);

/** A loop of your own on createLoop: a bar that bounces from side to side. */
function Bounce() {
  const phase = createLoop(() => ({ period: 1200 }));
  const x = () => (phase() < 0.5 ? phase() * 2 : 2 - phase() * 2) * 320;
  return (
    <Box width={400} height={16} radius={8} color="#262626ff" clip>
      <Box x={x()} y={0} width={80} height={16} radius={8} color="#3b82f6ff" />
    </Box>
  );
}

export const loop = () => <Bounce />;
