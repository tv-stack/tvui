// Live versions of the examples on docs/component/otp-input.
import { createSignal, onCleanup } from "solid-js";
import { Box, Button, List, OtpInput, Text, useTheme } from "@tvui-kit/component";

function Caption(props: { children: string }) {
  const theme = useTheme();
  return (
    <Text fontSize={theme.typography.sm.fontSize} lineHeight={theme.typography.sm.lineHeight} color={theme.colors.mutedForeground}>
      {props.children}
    </Text>
  );
}

export const usage = () => <OtpInput autofocus label="Verification code" />;

export const controlled = () => {
  const [code, setCode] = createSignal("");
  return (
    <Box direction="column" gap={24}>
      <OtpInput autofocus label="Code" length={4} value={code()} onValueChange={setCode} />
      <Caption>{`Code: "${code()}"`}</Caption>
    </Box>
  );
};

export const masked = () => <OtpInput autofocus label="PIN" length={4} masked defaultValue="12" />;

export const groups = () => (
  <List orientation="vertical" gap={32} autofocus>
    <OtpInput label="Code" length={6} groups={3} />
    <OtpInput label="Activation code" length={8} groups={4} mode="alphanumeric" separator="-" />
  </List>
);

export const sizes = () => (
  <List orientation="vertical" gap={24} autofocus>
    <OtpInput size="sm" label="Small" length={4} />
    <OtpInput label="Medium (default)" length={4} />
    <OtpInput size="lg" label="Large" length={4} />
  </List>
);

export const states = () => (
  <List orientation="vertical" gap={24} autofocus>
    <OtpInput label="Code" length={4} description="Sent to +84 ••• 123" />
    <OtpInput label="Code" length={4} defaultValue="1234" error="That code is not right" />
    <OtpInput label="Code" length={4} defaultValue="12" disabled />
  </List>
);

export const verify = () => {
  const [status, setStatus] = createSignal("Enter the code we sent");
  const [wrong, setWrong] = createSignal(false);
  const [left, setLeft] = createSignal(30);
  const timer = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
  onCleanup(() => clearInterval(timer));
  const check = (code: string) => {
    setWrong(code !== "123456");
    setStatus(code === "123456" ? "Verified" : "Wrong code, try again");
  };
  return (
    <List orientation="vertical" gap={24} autofocus>
      <OtpInput label="Code (123456)" clearOnFocus error={wrong()} onComplete={check} />
      <Box direction="row" gap={24} align="center">
        <Button disabled={left() > 0} onPress={() => (setLeft(30), setStatus("A new code is on its way"))}>
          {left() > 0 ? `Resend in ${left()} s` : "Resend code"}
        </Button>
        <Caption>{status()}</Caption>
      </Box>
    </List>
  );
};
