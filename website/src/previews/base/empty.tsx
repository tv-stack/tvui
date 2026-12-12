// Live versions of the examples on docs/base/empty.
import { Box, Button, Empty, Text } from "@tvui-kit/base";
import { useLook, usePalette, type Palette } from "./look";

const button = (p: Palette, text: string) => (
  <Button label={text} width={240} height={56} style={useLook(p)}>
    <Text fontSize={28} color={p.text}>
      {text}
    </Text>
  </Button>
);

export const usage = () => {
  const p = usePalette();
  return (
    <Empty
      autofocus
      gap={20}
      media={<Box width={96} height={96} radius={48} color={p.fill} />}
      title={
        <Text fontSize={40} color={p.text}>
          No results
        </Text>
      }
      description={
        <Text fontSize={28} color={p.subtle}>
          Try another word, or browse the categories.
        </Text>
      }
      actions={
        <>
          {button(p, "Search again")}
          {button(p, "Browse")}
        </>
      }
    />
  );
};

export const vertical = () => {
  const p = usePalette();
  return (
    <Empty
      autofocus
      align="start"
      gap={20}
      title={
        <Text fontSize={40} color={p.text}>
          Your list is empty
        </Text>
      }
      description={
        <Text fontSize={28} color={p.subtle}>
          Add shows and films to watch them later.
        </Text>
      }
      actionsOrientation="vertical"
      actions={
        <>
          {button(p, "Browse films")}
          {button(p, "Browse shows")}
        </>
      }
    />
  );
};
