// Live versions of the examples on docs/component/tag.
import { For, createSignal } from "solid-js";
import { Box, Image, List, Tag, Text, useTheme } from "@tvui-kit/component";
import { flame, sparkles, star, zap } from "@tvui-kit/component/icons";
import { img } from "../assets";

function Caption(props: { children: string }) {
  const theme = useTheme();
  return (
    <Text fontSize={theme.typography.sm.fontSize} lineHeight={theme.typography.sm.lineHeight} color={theme.colors.mutedForeground}>
      {props.children}
    </Text>
  );
}

const tones = ["primary", "secondary", "danger", "success", "warning", "info"] as const;

export const usage = () => (
  <Box direction="row" gap={16}>
    <Tag>Drama</Tag>
    <Tag tone="primary">4K</Tag>
    <Tag tone="danger">Live</Tag>
  </Box>
);

export const variants = () => (
  <Box direction="column" gap={24}>
    <Box direction="row" gap={16}>
      <For each={tones}>{(tone) => <Tag tone={tone}>{tone}</Tag>}</For>
    </Box>
    <Box direction="row" gap={16}>
      <For each={tones}>
        {(tone) => (
          <Tag tone={tone} outline>
            {tone}
          </Tag>
        )}
      </For>
    </Box>
  </Box>
);

export const sizes = () => (
  <Box direction="row" gap={16} align="center">
    <Tag size="sm">Small</Tag>
    <Tag>Medium</Tag>
    <Tag size="sm" pill tone="success">
      Small pill
    </Tag>
    <Tag pill tone="info">
      Pill
    </Tag>
    <Tag radius={0} tone="warning">
      Square
    </Tag>
  </Box>
);

export const icons = () => (
  <Box direction="row" gap={16}>
    <Tag icon={flame} tone="danger">
      Trending
    </Tag>
    <Tag icon={star} tone="warning">
      Top 10
    </Tag>
    <Tag icon={sparkles} tone="primary">
      New
    </Tag>
    <Tag icon={zap} outline tone="info">
      Fast
    </Tag>
  </Box>
);

export const metadata = () => {
  const theme = useTheme();
  return (
    <Box direction="row" gap={40}>
      <Image src={img("forest-tall.jpg")} alt="Highlands" width={240} height={360} />
      <Box direction="column" gap={24}>
        <Text fontSize={theme.typography.lg.fontSize} color={theme.colors.foreground}>
          Highlands
        </Text>
        <Box direction="row" gap={12}>
          <Tag size="sm" outline>
            2026
          </Tag>
          <Tag size="sm" outline>
            TV-PG
          </Tag>
          <Tag size="sm" tone="primary">
            4K
          </Tag>
          <Tag size="sm" tone="primary">
            HDR
          </Tag>
          <Tag size="sm" tone="danger" icon={flame}>
            Trending
          </Tag>
        </Box>
        <Box direction="row" gap={12}>
          <Tag size="sm">Documentary</Tag>
          <Tag size="sm">Nature</Tag>
        </Box>
      </Box>
    </Box>
  );
};

const genres = ["Drama", "Comedy", "Documentary", "Sci-fi", "Kids", "Sports"];

export const filters = () => {
  const [on, setOn] = createSignal<string[]>(["Drama"]);
  const set = (g: string, pressed: boolean) => setOn((list) => (pressed ? [...list, g] : list.filter((x) => x !== g)));
  return (
    <Box direction="column" gap={32}>
      <List autofocus gap={16}>
        <For each={genres}>
          {(g) => (
            <Tag pill pressed={on().includes(g)} onPressedChange={(p) => set(g, p)}>
              {g}
            </Tag>
          )}
        </For>
      </List>
      <Caption>{on().length ? `Showing: ${on().join(", ")}` : "Showing everything"}</Caption>
    </Box>
  );
};

export const removable = () => {
  const [people, setPeople] = createSignal(["Ada", "Grace", "Alan", "Linus"]);
  return (
    <Box direction="column" gap={32}>
      <List autofocus gap={16}>
        <For each={people()}>
          {(name) => (
            <Tag pill onRemove={() => setPeople((list) => list.filter((n) => n !== name))}>
              {name}
            </Tag>
          )}
        </For>
      </List>
      <Caption>{people().length ? "OK, Delete or a click removes a name" : "Everyone was removed"}</Caption>
    </Box>
  );
};

export const pressable = () => {
  const [opened, setOpened] = createSignal("Press OK on a tag");
  return (
    <Box direction="column" gap={32}>
      <List autofocus gap={16}>
        <For each={["Action", "Thriller", "Romance"]}>{(g) => <Tag onPress={() => setOpened(`Opening ${g}`)}>{g}</Tag>}</For>
        <Tag onPress={() => {}} disabled>
          Unavailable
        </Tag>
      </List>
      <Caption>{opened()}</Caption>
    </Box>
  );
};
