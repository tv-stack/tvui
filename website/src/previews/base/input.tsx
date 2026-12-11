// Live versions of the examples on docs/base/input.
import { Repeat, createSignal, merge } from "solid-js";
import { Box, Focusable, Input, List, Text, createTextField, useMeasureText, type InputProps, type TextFieldProps } from "@tvui-kit/base";

// The docs' base examples are unstyled; previews add this one look so the field and its focus show.
const field = {
  width: 720,
  padding: [12, 20],
  color: "#262626ff",
  radius: 12,
  border: { width: 2, color: "#404040ff" },
  $focus: { border: { width: 4, color: "#3b82f6ff" } },
  $disabled: { alpha: 0.4 },
} satisfies InputProps["style"];

const text = { fontSize: 30, lineHeight: 40, textColor: "#fafafaff", placeholderColor: "#a3a3a3ff", caretColor: "#3b82f6ff" } as const;

export const usage = () => <Input autofocus label="Name" placeholder="Enter your name" style={field} {...text} />;

export const controlled = () => {
  const [name, setName] = createSignal("Grace");
  return (
    <List orientation="vertical" gap={24}>
      <Input autofocus label="Name" value={name()} onValueChange={setName} style={field} {...text} />
      <Text fontSize={30} color="#a3a3a3ff">{`${name().length} characters`}</Text>
    </List>
  );
};

export const masked = () => <Input autofocus label="Password" masked defaultValue="password123" style={field} {...text} />;

export const multiline = () => (
  <Input
    autofocus
    label="Notes"
    multiline
    rows={2}
    maxRows={5}
    defaultValue="Enter breaks the line; the field grows up to five lines."
    style={{ ...field, width: 900 }}
    {...text}
  />
);

/** Four digit boxes on createTextField: the field's state, drawn your own way. */
function Pin(props: TextFieldProps & { label: string; autofocus?: boolean }) {
  const measure = useMeasureText();
  const pin = createTextField(merge(props, { maxLength: 4, pattern: /^\d*$/, inputMode: "numeric" as const }), {
    measure: (t) => measure(t, { fontSize: 40 }),
    width: () => 0,
    lineHeight: () => 52,
    rows: () => 1,
    maskChar: () => "•",
  });
  return (
    <Focusable
      autofocus={props.autofocus}
      label={`${props.label}, ${pin.value().length} of 4 digits`}
      direction="row"
      gap={16}
      onPress={() => pin.startEditing()}
      onKeyDown={pin.onKeyDown}
      onPointerDown={() => (pin.startEditing(), true)}
      onFocusChange={pin.onFocusChange}
      style={{ radius: 12, border: { width: 0, color: "#3b82f6ff" }, padding: 8, $focus: { border: { width: 4, color: "#3b82f6ff" } } }}
    >
      <Repeat count={4}>
        {(i) => (
          <Box
            width={72}
            height={88}
            radius={12}
            direction="row"
            justify="center"
            align="center"
            color="#262626ff"
            border={{ width: 3, color: pin.editing() && Math.min(pin.value().length, 3) === i ? "#3b82f6ff" : "#404040ff" }}
          >
            <Text fontSize={40} color="#fafafaff">
              {pin.value()[i] ?? ""}
            </Text>
          </Box>
        )}
      </Repeat>
    </Focusable>
  );
}

export const custom = () => {
  const [code, setCode] = createSignal("");
  return (
    <List orientation="vertical" gap={24}>
      <Pin autofocus label="Parental PIN" onValueChange={setCode} />
      <Text fontSize={30} color="#a3a3a3ff">
        {code().length === 4 ? `PIN ${code()} entered` : "Press Enter, then type 4 digits"}
      </Text>
    </List>
  );
};
