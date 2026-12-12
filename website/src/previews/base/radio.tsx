// Live versions of the examples on docs/base/radio.
import { createSignal } from "solid-js";
import { Box, Radio, RadioGroup, Text, useRadioGroup, type RadioProps } from "@tvui-kit/base";
import { look } from "./look";

const choice = { ...look, padding: [0, 24], $pressed: { color: "#3b82f6ff" } } as const;

export const usage = () => (
  <RadioGroup autofocus defaultValue="auto" gap={16}>
    <Radio value="auto" label="Auto" width={240} height={64} style={choice}>
      <Text fontSize={30}>Auto</Text>
    </Radio>
    <Radio value="hd" label="1080p" width={240} height={64} style={choice}>
      <Text fontSize={30}>1080p</Text>
    </Radio>
    <Radio value="sd" label="720p" width={240} height={64} style={choice}>
      <Text fontSize={30}>720p</Text>
    </Radio>
  </RadioGroup>
);

export const controlled = () => {
  const [side, setSide] = createSignal("left");
  return (
    <Box direction="column" gap={24}>
      <RadioGroup autofocus orientation="horizontal" value={side()} onValueChange={setSide} gap={16}>
        {["left", "center", "right"].map((s) => (
          <Radio value={s} label={s} width={200} height={64} style={choice}>
            <Text fontSize={30}>{s}</Text>
          </Radio>
        ))}
      </RadioGroup>
      <Text fontSize={30} color="#a3a3a3ff">{`Aligned ${side()}`}</Text>
    </Box>
  );
};

/** A radio of your own: a ring with a dot, drawn from the group's state. */
function Dot(props: RadioProps<string> & { text: string }) {
  const group = useRadioGroup<string>();
  const on = () => group?.value() === props.value;
  return (
    <Radio {...props} height={56} style={{ ...look, color: "#00000000", padding: [0, 16], justify: "start" }} gap={16}>
      <Box width={32} height={32} radius={16} border={{ width: 3, color: on() ? "#3b82f6ff" : "#737373ff" }}>
        <Box x={8} y={8} width={16} height={16} radius={8} color="#3b82f6ff" alpha={on() ? 1 : 0} />
      </Box>
      <Text fontSize={30}>{props.text}</Text>
    </Radio>
  );
}

export const custom = () => (
  <RadioGroup autofocus defaultValue="cc" gap={8}>
    <Dot value="off" label="Off" text="Off" />
    <Dot value="cc" label="English (CC)" text="English (CC)" />
    <Dot value="vi" label="Vietnamese" text="Vietnamese" />
  </RadioGroup>
);

export const alone = () => {
  const [agreed, setAgreed] = createSignal(false);
  return (
    <Radio autofocus label="I accept the terms" checked={agreed()} onCheckedChange={setAgreed} width={420} height={64} style={choice}>
      <Text fontSize={30}>{agreed() ? "Accepted" : "Accept the terms"}</Text>
    </Radio>
  );
};
