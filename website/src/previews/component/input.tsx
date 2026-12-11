// Live versions of the examples on docs/component/input.
import { For, createSignal } from "solid-js";
import { Box, Button, Input, List, Text, ThemeProvider, useFocus, useTheme, type HostNode } from "@tvui-kit/component";
import { contextMenu } from "@tvui-kit/component/input/context-menu";
import { touchMenu } from "@tvui-kit/component/input/touch-menu";
import { TokenText, createTokenTable, fromMarkup, toMarkup, tokens, type TextToken } from "@tvui-kit/component/input/tokens";

/** A magnifier drawn from boxes: a ring and a handle. */
function SearchIcon() {
  const theme = useTheme();
  return (
    <Box width={30} height={30}>
      <Box width={22} height={22} radius={11} border={{ width: 3, color: theme.colors.mutedForeground }} />
      <Box x={19} y={19} width={9} height={9} radius={3} color={theme.colors.mutedForeground} />
    </Box>
  );
}

function Caption(props: { children: string }) {
  const theme = useTheme();
  return (
    <Text fontSize={theme.typography.sm.fontSize} lineHeight={theme.typography.sm.lineHeight} color={theme.colors.mutedForeground}>
      {props.children}
    </Text>
  );
}

export const usage = () => <Input autofocus label="Name" placeholder="Enter your name" />;

export const defaultValue = () => <Input autofocus label="Name" defaultValue="Ada Lovelace" />;

export const controlled = () => {
  const [name, setName] = createSignal("Grace");
  return (
    <Box direction="column" gap={24}>
      <Input autofocus label="Profile name" value={name()} onValueChange={setName} />
      <Caption>{`Hello, ${name() || "stranger"}!`}</Caption>
    </Box>
  );
};

export const sizes = () => (
  <List orientation="vertical" gap={24} autofocus>
    <Input size="sm" width={560} placeholder="Small" />
    <Input size="md" width={560} placeholder="Medium (default)" />
    <Input size="lg" width={560} placeholder="Large" />
  </List>
);

export const adornments = () => (
  <List orientation="vertical" gap={24} autofocus>
    <Input placeholder="Search movies and shows" prefix={<SearchIcon />} />
    <Input label="Website" prefix="https://" placeholder="example.com" />
    <Input label="Weight" defaultValue="72" suffix="kg" width={360} />
  </List>
);

export const clearable = () => <Input autofocus clearable label="Search" defaultValue="The Expanse" prefix={<SearchIcon />} />;

export const password = () => (
  <List orientation="vertical" gap={24} autofocus>
    <Input label="Wi-Fi password" masked revealable defaultValue="password123" />
    <Input label="PIN" masked placeholder="4 digits" maxLength={4} pattern={/^\d*$/} width={360} />
  </List>
);

export const states = () => (
  <List orientation="vertical" gap={24} autofocus>
    <Input label="Account ID (read-only)" readOnly defaultValue="TV-4821-0093" />
    <Input label="Email (disabled)" disabled defaultValue="ada@example.com" />
  </List>
);

export const clearOnEscape = () => <Input autofocus clearOnEscape label="Search" defaultValue="Press Enter, then Escape" />;

export const validation = () => {
  const [email, setEmail] = createSignal("ada@");
  const valid = () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email());
  return (
    <List orientation="vertical" gap={24} autofocus>
      <Input label="Email" value={email()} onValueChange={setEmail} error={valid() ? undefined : "Enter an email like name@example.com"} />
      <Input label="Amount" description="Numbers only: other keys are refused" allow={(v) => v === "" || /^\d*\.?\d*$/.test(v)} />
      <Input label="Username" description="Letters and digits" pattern={/^[a-zA-Z0-9]*$/} />
    </List>
  );
};

export const maxLength = () => <Input autofocus label="Profile name" maxLength={20} showCount defaultValue="Living room TV" />;

export const formats = () => {
  const [amount, setAmount] = createSignal("");
  return (
    <List orientation="vertical" gap={24} autofocus>
      <Input label="Phone" format="(999) 999-9999" placeholder="(555) 123-4567" />
      <Input label="Activation code" format="AAA-999" placeholder="ABC-123" width={360} />
      <Input
        label="Amount"
        format={{ type: "number", decimals: 2 }}
        prefix="$"
        onValueChange={(_, raw) => setAmount(raw)}
        description={`Number(value): ${amount() ? Number(amount()) : "-"}`}
      />
    </List>
  );
};

export const multiline = () => (
  <Input
    autofocus
    multiline
    rows={2}
    maxRows={4}
    width={900}
    label="Message"
    description="Grows to four lines, then scrolls"
    defaultValue="Enter breaks the line. Back or Escape ends editing."
  />
);

export const loading = () => <Input autofocus loading label="Search" defaultValue="Star" prefix={<SearchIcon />} />;

export const events = () => {
  const [log, setLog] = createSignal<string[]>([]);
  const add = (line: string) => setLog((l) => [...l.slice(-4), line]);
  return (
    <Box direction="row" gap={64}>
      <Input
        autofocus
        label="Events"
        placeholder="Type, then press Enter"
        onFocusChange={(f) => add(f ? "focus" : "blur")}
        onEditingChange={(e) => add(e ? "editing started" : "editing ended")}
        onValueChange={(v) => add(`change: ${v}`)}
        onSubmit={(v) => add(`submit: ${v}`)}
        width={600}
      />
      <Box direction="column" gap={8} width={600}>
        <For each={log()}>{(line) => <Caption>{line}</Caption>}</For>
      </Box>
    </Box>
  );
};

export const appearance = () => {
  const theme = useTheme();
  const [focused, setFocused] = createSignal(false);
  return (
    <Box direction="column" width={640}>
      <Input appearance={false} autofocus placeholder="A field with no frame" onFocusChange={setFocused} />
      <Box width={640} height={focused() ? 4 : 2} color={focused() ? theme.colors.ring : theme.colors.border} />
    </Box>
  );
};

const titles = ["Arrival", "Blade Runner", "Dune", "Dune: Part Two", "Interstellar", "Moon", "Solaris", "Sunshine"];

export const suggestions = () => {
  const focus = useFocus();
  let input!: HostNode;
  const [query, setQuery] = createSignal("");
  const matches = () => titles.filter((t) => query() && t.toLowerCase().includes(query().toLowerCase())).slice(0, 4);
  return (
    <List orientation="vertical" gap={8} autofocus>
      <Input
        ref={(node) => (input = node)}
        label="Search titles"
        placeholder="Try “dune”, then Down"
        value={query()}
        onValueChange={setQuery}
        prefix={<SearchIcon />}
      />
      <For each={matches()}>
        {(title) => (
          <Button
            variant="ghost"
            size="sm"
            onPress={() => {
              setQuery(title);
              focus(input);
            }}
          >
            {title}
          </Button>
        )}
      </For>
    </List>
  );
};

export const form = () => {
  const [sent, setSent] = createSignal("");
  const [name, setName] = createSignal("");
  const [email, setEmail] = createSignal("");
  return (
    <Box direction="column" gap={24}>
      <List orientation="vertical" gap={24} autofocus>
        <Input label="Name" value={name()} onValueChange={setName} placeholder="Ada Lovelace" />
        <Input label="Email" value={email()} onValueChange={setEmail} placeholder="ada@example.com" inputMode="email" />
        <Button onPress={() => setSent(`Sent: ${name() || "-"}, ${email() || "-"}`)}>Send</Button>
      </List>
      <Caption>{sent()}</Caption>
    </Box>
  );
};

export const contextMenuUsage = () => (
  <List orientation="vertical" gap={24} autofocus>
    <Input label="Title" defaultValue="Right-click the text" extensions={[contextMenu()]} />
    <Input label="Wi-Fi password" masked defaultValue="password123" extensions={[contextMenu()]} />
  </List>
);

export const contextMenuItems = () => {
  const [found, setFound] = createSignal("");
  return (
    <Box direction="column" gap={24}>
      <Input
        autofocus
        label="Search"
        defaultValue="Blade Runner 2049"
        extensions={[
          contextMenu({
            items: ({ field, index }) => [
              {
                id: "word",
                label: "Search this word",
                onSelect: () => {
                  const v = field.value();
                  const start = v.lastIndexOf(" ", index - 1) + 1;
                  const end = v.indexOf(" ", index);
                  setFound(v.slice(start, end < 0 ? v.length : end));
                },
              },
            ],
          }),
        ]}
      />
      <Caption>{found() ? `Searching for "${found()}"` : "Right-click a word"}</Caption>
    </Box>
  );
};

export const menus = () => <Input autofocus label="Title" defaultValue="Long-press or right-click" extensions={[contextMenu(), touchMenu()]} />;

export const pasteFiles = () => {
  const [files, setFiles] = createSignal<string[]>([]);
  return (
    <Box direction="column" gap={24}>
      <Input
        autofocus
        label="Message"
        placeholder="Paste text, an image or a file"
        onPaste={(_, data) => {
          if (!data?.files.length) return;
          setFiles(data.files.map((f) => `${f.name}, ${Math.ceil(f.size / 1024)} KB`));
          return true;
        }}
      />
      <Caption>{files().length ? `Attached: ${files().join("; ")}` : "No attachments"}</Caption>
    </Box>
  );
};

export const currency = () => {
  const [usd, setUsd] = createSignal("");
  const [vnd, setVnd] = createSignal("");
  return (
    <List orientation="vertical" gap={24} autofocus>
      <Input
        label="Price (en)"
        prefix="$"
        format={{ type: "number", separator: ",", decimal: ".", decimals: 2 }}
        defaultValue="1,234.50"
        inputMode="decimal"
        onValueChange={(_, raw) => setUsd(raw)}
        description={`Number: ${usd() || "1234.5"}`}
      />
      <Input
        label="Price (vi)"
        suffix="VND"
        format={{ type: "number", separator: ".", decimal: ",", decimals: 0 }}
        defaultValue="1.250.000"
        inputMode="numeric"
        onValueChange={(_, raw) => setVnd(raw)}
        description={`Number: ${vnd() || "1250000"}`}
      />
    </List>
  );
};

export const caretBlink = () => {
  const theme = useTheme();
  return (
    <ThemeProvider theme={{ ...theme, caret: { blink: false } }}>
      <List orientation="vertical" gap={24} autofocus>
        <Input label="Steady, from the theme" defaultValue="caret.blink is false" />
        <Input label="Its own blink" caretBlink={250} defaultValue="caretBlink={250} wins" />
      </List>
    </ThemeProvider>
  );
};

const team: TextToken[] = [
  { id: "1", label: "Ada Lovelace", kind: "person" },
  { id: "2", label: "Alan Turing", kind: "person" },
  { id: "3", label: "Grace Hopper", kind: "person" },
];
const docs: TextToken[] = [
  { id: "spec", label: "Spec", kind: "doc" },
  { id: "roadmap", label: "Roadmap", kind: "doc" },
];
const find = (list: TextToken[]) => (q: string) => list.filter((t) => t.label.toLowerCase().includes(q.toLowerCase()));

export const tokensUsage = () => {
  const table = createTokenTable();
  const [opened, setOpened] = createSignal("");
  return (
    <Box direction="column" gap={24}>
      <Input
        autofocus
        width={900}
        label="Message"
        description="@ for a person, # for a document"
        defaultValue={`Ask ${table.charFor(team[2]!)} about ${table.charFor(docs[0]!)} `}
        extensions={[
          tokens({
            table,
            triggers: [
              { char: "@", suggest: find(team) },
              { char: "#", suggest: find(docs) },
            ],
            onActivate: (token) => setOpened(token.label),
            preview: (token) => (token.kind === "doc" ? `Document: ${token.label}` : `${token.label}, engineer`),
          }),
        ]}
      />
      <Caption>{opened() ? `Opened ${opened()}` : "Select a chip with the arrows and press OK, or click it"}</Caption>
    </Box>
  );
};

export const tokensSaved = () => {
  const table = createTokenTable();
  const [draft, setDraft] = createSignal(fromMarkup("Thanks @[Alan Turing](person:2)! ", table));
  const [sent, setSent] = createSignal<string[]>([]);
  return (
    <Box direction="column" gap={24}>
      <Input
        autofocus
        width={900}
        label="Reply"
        value={draft()}
        onValueChange={setDraft}
        onSubmit={(value) => {
          setSent((list) => [...list, value]);
          setDraft("");
        }}
        extensions={[tokens({ table, triggers: [{ suggest: find(team) }] })]}
      />
      <Caption>{`Saved: ${toMarkup(draft(), table) || "(empty)"}`}</Caption>
      <For each={sent()}>{(message) => <TokenText value={message} table={table} size="sm" />}</For>
    </Box>
  );
};
