// Live versions of the examples on docs/base/pagination.
import { createSignal } from "solid-js";
import { Box, List, Pagination, Text } from "@tvui-kit/base";
import { useLook, usePalette, type Palette } from "./look";

// The current page ($pressed) filled in the accent color, with text on it; the focused one ringed.
const button = (p: Palette) =>
  ({
    ...useLook(p),
    justify: "start",
    height: 64,
    padding: [0, 22],
    color: "#00000000",
    $pressed: { color: p.accent },
  }) as const;

export const usage = () => {
  const p = usePalette();
  return <Pagination autofocus total={20} gap={8} buttonStyle={button(p)} textColor={p.text} currentTextColor={p.onAccent} />;
};

export const controlled = () => {
  const p = usePalette();
  const [page, setPage] = createSignal(5);
  return (
    <List orientation="vertical" gap={32}>
      <Pagination
        autofocus
        total={50}
        page={page()}
        onPageChange={setPage}
        siblings={2}
        gap={8}
        buttonStyle={button(p)}
        textColor={p.text}
        currentTextColor={p.onAccent}
      />
      <Text fontSize={30} color={p.subtle}>{`Results ${(page() - 1) * 24 + 1} to ${page() * 24}`}</Text>
    </List>
  );
};

export const compact = () => {
  const p = usePalette();
  return (
    <Pagination autofocus total={12} defaultPage={3} pages={false} firstLast gap={8} buttonStyle={button(p)} textColor={p.text} currentTextColor={p.onAccent} />
  );
};

export const dots = () => {
  const p = usePalette();
  return (
    <Pagination
      autofocus
      total={5}
      siblings={5}
      previousNext={false}
      gap={4}
      buttonStyle={{ ...useLook(p), width: 48, height: 48, color: "#00000000" }}
      renderPage={(_, s) => <Box width={s().current ? 28 : 14} height={14} radius={7} color={s().current ? p.text : p.subtle} />}
    />
  );
};
