// Live versions of the examples on docs/component/pagination.
import { createSignal } from "solid-js";
import { Box, Button, List, Pagination, Text, useTheme } from "@tvui-kit/component";

export const usage = () => <Pagination autofocus total={20} />;

export const results = () => {
  const theme = useTheme();
  const [page, setPage] = createSignal(1);
  return (
    <List orientation="vertical" gap={40}>
      <List>
        {[1, 2, 3, 4].map((n) => (
          <Button variant="secondary" width={300} height={170}>{`Result ${(page() - 1) * 4 + n}`}</Button>
        ))}
      </List>
      <Pagination autofocus total={25} page={page()} onPageChange={setPage} />
      <Text fontFamily={theme.typography.fontFamily} fontSize={24} color={theme.colors.mutedForeground}>
        Page Up and Page Down (or a remote's Channel keys) turn the page from any button
      </Text>
    </List>
  );
};

export const variants = () => (
  <List orientation="vertical" gap={40}>
    <Pagination autofocus total={50} defaultPage={10} siblings={2} />
    <Pagination variant="compact" total={12} defaultPage={3} firstLast />
    <Pagination variant="dots" total={5} defaultPage={2} />
  </List>
);

export const sizes = () => (
  <List orientation="vertical" gap={32}>
    <Pagination autofocus size="sm" total={8} />
    <Pagination size="md" total={8} />
    <Pagination size="lg" total={8} />
  </List>
);

export const hero = () => {
  const theme = useTheme();
  const [slide, setSlide] = createSignal(1);
  const titles = ["Dune", "Arrival", "Heat", "Alien", "Up"];
  return (
    <List orientation="vertical" gap={32}>
      <Box width={960} height={420} radius={theme.radius.lg} color={theme.colors.secondary} direction="row" align="center" justify="center">
        <Text fontFamily={theme.typography.fontFamily} fontSize={64} color={theme.colors.foreground}>{titles[slide() - 1]!}</Text>
      </Box>
      <Pagination autofocus variant="dots" total={titles.length} page={slide()} onPageChange={setSlide} />
    </List>
  );
};

export const disabled = () => <Pagination total={8} defaultPage={3} disabled />;
