// Live versions of the examples on docs/base/otp-input.
import { Box, OtpInput, Text } from "@tvui-kit/base";

export const usage = () => <OtpInput autofocus label="Code" length={6} />;

export const look = () => (
  <OtpInput
    autofocus
    label="Code"
    length={6}
    groups={3}
    look={{
      cellWidth: 64,
      cellHeight: 80,
      radius: 40,
      cellColor: "#1e1b4bff",
      borderColor: "#312e81ff",
      activeColor: "#a855f7ff",
      separator: "-",
      fontSize: 40,
    }}
  />
);

export const cells = () => (
  <OtpInput
    autofocus
    label="PIN"
    length={4}
    masked
    look={{
      cellColor: "#00000000",
      borderWidth: 0,
      activeBorderWidth: 0,
      gap: 24,
      cellWidth: 40,
    }}
    renderCell={(cell) => (
      <Box direction="column" align="center" gap={8}>
        <Box width={20} height={20} radius={10} color={cell.char ? "#fafafaff" : "#404040ff"} />
        <Box width={32} height={4} radius={2} color={cell.active ? "#3b82f6ff" : "#00000000"} />
      </Box>
    )}
  />
);

export const label = () => (
  <Box direction="column" gap={16}>
    <Text fontSize={26} color="#a3a3a3ff">
      Enter the 4-digit code
    </Text>
    <OtpInput autofocus label="Code" length={4} onComplete={(code) => console.log(code)} />
  </Box>
);
