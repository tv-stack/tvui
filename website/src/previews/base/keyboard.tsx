// Live versions of the examples on docs/base/keyboard.
import { createSignal } from "solid-js";
import { Box, HostList, Input, Keyboard, Text, actionKey, chars, createKeyboardTarget, symbolsLayout, symbolsMoreLayout, type KeyboardLayout, type KeyboardLook } from "@tvui-kit/base";
import { alphanumericGridLayout } from "@tvui-kit/base/keyboard/layouts";
import { usePalette, type Palette } from "./look";

// The keys in the frame theme's colors.
const keyLook = (p: Palette): KeyboardLook => ({
  textColor: p.text,
  keyColor: p.fill,
  actionKeyColor: p.line,
  activeKeyColor: p.text,
  activeTextColor: p.stage,
  focus: { scale: 1.1, border: { width: 4, color: p.accent } },
});

export const usage = () => {
  const p = usePalette();
  const target = createKeyboardTarget();
  return (
    <HostList orientation="vertical" gap={24}>
      <Input
        label="Name"
        placeholder="Type with the remote"
        style={{ width: 872, padding: [12, 20], color: p.fill, radius: 12, border: { width: 2, color: p.line }, $focus: { border: { width: 4, color: p.accent } } }}
        fontSize={30}
        textColor={p.text}
        placeholderColor={p.subtle}
        caretColor={p.accent}
        extensions={[target.input]}
      />
      <Keyboard autofocus target={target} look={keyLook(p)} />
    </HostList>
  );
};

export const look = () => (
  <Keyboard
    autofocus
    look={{
      keyWidth: 72,
      keyHeight: 56,
      gap: 12,
      radius: 28,
      fontSize: 26,
      keyColor: "#1e1b4bff",
      actionKeyColor: "#312e81ff",
      activeKeyColor: "#a855f7ff",
      activeTextColor: "#ffffffff",
      textColor: "#e0e7ffff",
      focus: { scale: 1.15, color: "#a855f7ff", border: { width: 0, color: "#a855f7ff" } },
    }}
  />
);

export const renderKey = () => {
  const p = usePalette();
  return (
    <Keyboard
      autofocus
      look={{ ...keyLook(p), keyColor: "#00000000", actionKeyColor: "#00000000" }}
      renderKey={(key) => (
        <Box width={key.width} height={key.height} direction="column" justify="center" align="center" gap={6}>
          <Text fontSize={key.character ? 30 : 20} color={key.active ? p.stage : p.text}>
            {key.label}
          </Text>
          <Box width={key.focused ? 24 : 8} height={4} radius={2} color={key.focused ? p.accent : p.line} />
        </Box>
      )}
    />
  );
};

// A layout of your own: a yes/no and digits pad for a quiz on the remote.
const quizLayout: KeyboardLayout = {
  id: "quiz",
  name: "Quiz",
  rows: [
    [actionKey({ type: "text", text: "Yes" }, 2), actionKey({ type: "text", text: "No" }, 2)],
    chars("1234"),
    chars("5678"),
    [actionKey({ type: "clear" }, 2), actionKey({ type: "enter" }, 2, "Answer", "Answer")],
  ],
};

export const custom = () => {
  const p = usePalette();
  const [value, setValue] = createSignal("");
  const [answer, setAnswer] = createSignal("");
  return (
    <Box direction="row" gap={64} align="center">
      <Keyboard autofocus layouts={[quizLayout]} look={keyLook(p)} value={value()} onValueChange={setValue} onSubmit={setAnswer} />
      <Box direction="column" gap={16}>
        <Text fontSize={40} color={p.text}>
          {value() || " "}
        </Text>
        <Text fontSize={26} color={p.subtle}>
          {answer() ? `Answered: ${answer()}` : "Answer submits."}
        </Text>
      </Box>
    </Box>
  );
};

export const standalone = () => {
  const p = usePalette();
  const [typed, setTyped] = createSignal("");
  return (
    <Box direction="column" gap={24}>
      <Text fontSize={40} color={p.text}>
        {typed() || " "}
      </Text>
      <Keyboard
        autofocus
        look={keyLook(p)}
        onInput={(text) => setTyped((t) => t + text)}
        onKey={(key) => {
          if (key.action.type === "backspace") setTyped((t) => t.slice(0, -1));
          if (key.action.type === "clear") setTyped("");
        }}
      />
    </Box>
  );
};

// Keys of different widths, rows of different lengths.
const unevenLayout: KeyboardLayout = {
  id: "uneven",
  name: "Uneven rows",
  rows: [
    chars("abcdef"),
    chars("ghij"),
    [actionKey({ type: "shift" }, 1.5), ...chars("k"), actionKey({ type: "backspace" }, 2)],
    [actionKey({ type: "space" }, 4), ...chars("x")],
  ],
};

export const focus = () => {
  const p = usePalette();
  return (
    <Box direction="row" gap={64} align="center">
      <Keyboard autofocus wrap layouts={[unevenLayout]} look={{ ...keyLook(p), keyWidth: 96, keyHeight: 72 }} />
      <Box direction="column" gap={12} width={600}>
        <Text fontSize={26} color={p.subtle}>
          Up and Down: the key under the center, else the nearest.
        </Text>
        <Text fontSize={26} color={p.subtle}>
          Left and Right: along the row; wrap is on here.
        </Text>
      </Box>
    </Box>
  );
};

// The alphanumeric grid with outlined keys: the focused key filled in the text color.
export const grid = () => {
  const p = usePalette();
  return (
    <Keyboard
      autofocus
      layouts={[alphanumericGridLayout, symbolsLayout, symbolsMoreLayout]}
      look={{
        keyWidth: 80,
        keyHeight: 80,
        gap: 10,
        radius: 14,
        fontSize: 36,
        actionFontSize: 36,
        textColor: p.text,
        keyColor: "#00000000",
        actionKeyColor: "#00000000",
        activeKeyColor: p.accent,
        activeTextColor: p.onAccent,
        border: { width: 2, color: p.line },
        focus: { color: p.text, border: { width: 2, color: p.text } },
        focusTextColor: p.stage,
      }}
    />
  );
};
