// Live versions of the examples on docs/base/spinner.
import { Box, Spinner, Text, createLoop } from "@tvui-kit/base";
import { usePalette } from "./look";

export const usage = () => {
  const p = usePalette();
  return (
    <Box direction="row" gap={80} align="center">
      <Spinner size={96} dot={{ color: p.text }} label="Loading" speak />
      <Spinner shape="dots" size={24} dot={{ color: p.text }} />
      <Spinner size={96} count={12} period={1400} dot={{ color: p.accent }} />
      <Spinner size={96} animated={false} dot={{ color: p.subtle }} />
    </Box>
  );
};

export const inline = () => {
  const p = usePalette();
  return (
    <Box direction="row" gap={24} align="center">
      <Spinner size={40} dot={{ color: p.subtle }} />
      <Text fontSize={30} color={p.subtle}>
        Loading channels…
      </Text>
    </Box>
  );
};

/** A loop of your own on createLoop: a bar that bounces from side to side. */
function Bounce() {
  const p = usePalette();
  const phase = createLoop(() => ({ period: 1200 }));
  const x = () => (phase() < 0.5 ? phase() * 2 : 2 - phase() * 2) * 320;
  return (
    <Box width={400} height={16} radius={8} color={p.fill} clip>
      <Box x={x()} y={0} width={80} height={16} radius={8} color={p.accent} />
    </Box>
  );
}

export const loop = () => <Bounce />;
