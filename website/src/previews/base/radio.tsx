// Live versions of the examples on docs/base/radio.
import { createSignal } from "solid-js";
import { Box, Radio, RadioGroup, Text, useRadioGroup, type RadioProps } from "@tvui-kit/base";
import { useLook, usePalette, type Palette } from "./look";

// The checked radio ($pressed) filled in the accent color, the focused one ringed.
const choice = (p: Palette) => ({ ...useLook(p), padding: [0, 24], $pressed: { color: p.accent } }) as const;

export const usage = () => {
  const p = usePalette();
  return (
    <RadioGroup autofocus defaultValue="auto" gap={16}>
      <Radio value="auto" label="Auto" width={240} height={64} style={choice(p)}>
        <Text fontSize={30} color={p.text}>
          Auto
        </Text>
      </Radio>
      <Radio value="hd" label="1080p" width={240} height={64} style={choice(p)}>
        <Text fontSize={30} color={p.text}>
          1080p
        </Text>
      </Radio>
      <Radio value="sd" label="720p" width={240} height={64} style={choice(p)}>
        <Text fontSize={30} color={p.text}>
          720p
        </Text>
      </Radio>
    </RadioGroup>
  );
};

export const controlled = () => {
  const p = usePalette();
  const [side, setSide] = createSignal("left");
  return (
    <Box direction="column" gap={24}>
      <RadioGroup autofocus orientation="horizontal" value={side()} onValueChange={setSide} gap={16}>
        {["left", "center", "right"].map((s) => (
          <Radio value={s} label={s} width={200} height={64} style={choice(p)}>
            <Text fontSize={30} color={p.text}>
              {s}
            </Text>
          </Radio>
        ))}
      </RadioGroup>
      <Text fontSize={30} color={p.subtle}>{`Aligned ${side()}`}</Text>
    </Box>
  );
};

/** A radio of your own: a ring with a dot, drawn from the group's state. */
function Dot(props: RadioProps<string> & { text: string }) {
  const group = useRadioGroup<string>();
  const p = usePalette();
  const on = () => group?.value() === props.value;
  return (
    <Radio
      {...props}
      height={56}
      style={{
        ...useLook(p),
        color: "#00000000",
        padding: [0, 16],
        justify: "start",
      }}
      gap={16}
    >
      <Box width={32} height={32} radius={16} border={{ width: 3, color: on() ? p.accent : p.subtle }}>
        <Box x={8} y={8} width={16} height={16} radius={8} color={p.accent} alpha={on() ? 1 : 0} />
      </Box>
      <Text fontSize={30} color={p.text}>
        {props.text}
      </Text>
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
  const p = usePalette();
  const [agreed, setAgreed] = createSignal(false);
  return (
    <Radio autofocus label="I accept the terms" checked={agreed()} onCheckedChange={setAgreed} width={420} height={64} style={choice(p)}>
      <Text fontSize={30} color={p.text}>
        {agreed() ? "Accepted" : "Accept the terms"}
      </Text>
    </Radio>
  );
};
