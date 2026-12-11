// Live versions of the examples on docs/component/input.
import { For, createSignal } from "solid-js";
import { Box, Button, Input, List, Text, useFocus, useTheme, type HostNode } from "@tvui-kit/component";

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
