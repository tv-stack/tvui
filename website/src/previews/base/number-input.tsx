// Live versions of the examples on docs/base/number-input.
import { NumberInput, type NumberInputProps } from "@tvui-kit/base";
import { look } from "./look";

// The docs' base examples are unstyled; previews add this one look so the field and its focus show.
const field = {
  padding: [12, 20],
  color: "#262626ff",
  radius: 12,
  border: { width: 2, color: "#404040ff" },
  $focus: { border: { width: 4, color: "#3b82f6ff" } },
  $disabled: { alpha: 0.4 },
} satisfies NumberInputProps["style"];

const text = {
  fontSize: 30,
  lineHeight: 40,
  textColor: "#fafafaff",
  caretColor: "#3b82f6ff",
} as const;

export const usage = () => <NumberInput autofocus label="Copies" defaultValue={1} min={1} max={9} style={field} {...text} />;

export const decimals = () => <NumberInput autofocus label="Speed" defaultValue={1} min={0.25} max={2} step={0.25} style={field} {...text} />;

export const custom = () => (
  <NumberInput
    autofocus
    label="Temperature"
    defaultValue={21.5}
    step={0.5}
    min={16}
    max={30}
    width={440}
    height={72}
    stepperSize={72}
    stepperStyle={{
      ...look,
      radius: 36,
      $focus: { color: "#a855f7ff", border: { width: 0, color: "#a855f7ff" } },
    }}
    stepperLabels={["Cooler", "Warmer"]}
    style={field}
    {...text}
  />
);
