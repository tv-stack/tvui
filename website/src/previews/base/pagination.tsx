// Live versions of the examples on docs/base/pagination.
import { createSignal } from "solid-js";
import { Box, List, Pagination, Text } from "@tvui-kit/base";
import { look } from "./look";

const button = { ...look, justify: "start", height: 64, padding: [0, 22], color: "#00000000", $pressed: { color: "#3b82f6ff" } } as const;

export const usage = () => <Pagination autofocus total={20} gap={8} buttonStyle={button} textColor="#fafafaff" />;

export const controlled = () => {
  const [page, setPage] = createSignal(5);
  return (
    <List orientation="vertical" gap={32}>
      <Pagination autofocus total={50} page={page()} onPageChange={setPage} siblings={2} gap={8} buttonStyle={button} textColor="#fafafaff" />
      <Text fontSize={30} color="#a3a3a3ff">{`Results ${(page() - 1) * 24 + 1} to ${page() * 24}`}</Text>
    </List>
  );
};

export const compact = () => <Pagination autofocus total={12} defaultPage={3} pages={false} firstLast gap={8} buttonStyle={button} textColor="#fafafaff" />;

export const dots = () => (
  <Pagination
    autofocus
    total={5}
    siblings={5}
    previousNext={false}
    gap={4}
    buttonStyle={{ ...look, width: 48, height: 48, color: "#00000000" }}
    renderPage={(_, s) => <Box width={s().current ? 28 : 14} height={14} radius={7} color={s().current ? "#fafafaff" : "#737373ff"} />}
  />
);
