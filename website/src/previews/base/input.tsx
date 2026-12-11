// Live versions of the examples on docs/base/input.
import { Repeat, createSignal, merge } from "solid-js";
import { Box, Focusable, Input, List, Text, createTextField, useMeasureText, type InputProps, type TextFieldProps } from "@tvui-kit/base";
import { contextMenu } from "@tvui-kit/base/input/context-menu";
import { touchMenu } from "@tvui-kit/base/input/touch-menu";
import { TokenText, createTokenTable, toMarkup, tokens, type TextToken } from "@tvui-kit/base/input/tokens";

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

export const contextMenuUsage = () => (
  <List orientation="vertical" gap={24} autofocus>
    <Input label="Title" defaultValue="Right-click the text" extensions={[contextMenu()]} style={field} {...text} />
    <Input label="Code" readOnly defaultValue="TV-2048" extensions={[contextMenu()]} style={field} {...text} />
  </List>
);

export const contextMenuItems = () => (
  <Input
    autofocus
    label="Title"
    defaultValue="the last of us"
    extensions={[
      contextMenu({
        items: ({ field }) => [{ id: "upper", label: "Uppercase", onSelect: () => field.setValue(field.value().toUpperCase()) }],
        labels: { selectAll: "Select everything" },
      }),
    ]}
    style={field}
    {...text}
  />
);

export const contextMenuOwn = () => {
  const [opened, setOpened] = createSignal("Right-click the field");
  return (
    <List orientation="vertical" gap={24}>
      <Input
        autofocus
        label="Title"
        defaultValue="Night of the comet"
        extensions={[
          contextMenu({
            onOpen: ({ index, inSelection, commands }) => {
              setOpened(`At character ${index}${inSelection ? ", in the selection" : ""}: ${commands.join(", ")}`);
              return true;
            },
          }),
        ]}
        style={field}
        {...text}
      />
      <Text fontSize={30} color="#a3a3a3ff">
        {opened()}
      </Text>
    </List>
  );
};

export const touchMenuUsage = () => <Input autofocus label="Title" defaultValue="Long-press a word" extensions={[touchMenu()]} style={field} {...text} />;

export const pasteFiles = () => {
  const [files, setFiles] = createSignal("Paste an image or a file into the field");
  return (
    <List orientation="vertical" gap={24}>
      <Input
        autofocus
        label="Message"
        placeholder="Paste here"
        onPaste={(_, data) => {
          if (!data?.files.length) return;
          setFiles(data.files.map((f) => `${f.name} (${f.type}, ${f.size} bytes)`).join(", "));
          return true;
        }}
        style={field}
        {...text}
      />
      <Text fontSize={30} color="#a3a3a3ff">
        {files()}
      </Text>
    </List>
  );
};

export const caretBlink = () => (
  <List orientation="vertical" gap={24} autofocus>
    <Input label="Steady" caretBlink={false} defaultValue="A caret that does not blink" style={field} {...text} />
    <Input label="Slow" caretBlink={1000} defaultValue="A second per phase" style={field} {...text} />
  </List>
);

const people: TextToken[] = [
  { id: "1", label: "Ada Lovelace", kind: "person" },
  { id: "2", label: "Alan Turing", kind: "person" },
  { id: "3", label: "Grace Hopper", kind: "person" },
];

export const tokensUsage = () => {
  const table = createTokenTable();
  const [opened, setOpened] = createSignal("Type @ and a name");
  return (
    <List orientation="vertical" gap={24}>
      <Input
        autofocus
        label="Message"
        defaultValue={`Ask ${table.charFor(people[0]!)} `}
        extensions={[
          tokens({
            table,
            triggers: [{ char: "@", suggest: (q) => people.filter((p) => p.label.toLowerCase().includes(q.toLowerCase())) }],
            onActivate: (token) => setOpened(`Opened ${token.label}`),
            preview: (token) => `${token.label}, person ${token.id}`,
          }),
        ]}
        style={{ ...field, width: 900 }}
        {...text}
      />
      <Text fontSize={30} color="#a3a3a3ff">
        {opened()}
      </Text>
    </List>
  );
};

export const tokensDerive = () => {
  const table = createTokenTable();
  const [value, setValue] = createSignal("");
  return (
    <List orientation="vertical" gap={24}>
      <Input
        autofocus
        label="Post"
        placeholder="Type #news and a space"
        onValueChange={setValue}
        extensions={[tokens({ table, derive: [{ pattern: /#(\w+)/, token: (m) => ({ id: m[1]!, label: `#${m[1]}`, kind: "tag" }) }] })]}
        style={{ ...field, width: 900 }}
        {...text}
      />
      <Text fontSize={24} color="#a3a3a3ff">
        {toMarkup(value(), table) || "Saved as: (empty)"}
      </Text>
      <TokenText value={value()} table={table} fontSize={30} textColor="#fafafaff" />
    </List>
  );
};
