// Live versions of the examples on docs/base/image.
import { For, createSignal } from "solid-js";
import { Box, Button, Image, List, Text, type ImageStatus } from "@tvui-kit/base";
import { img, titles } from "../assets";
import { usePalette } from "./look";

export const usage = () => {
  const p = usePalette();
  return <Image src={img("desert-wide.jpg")} width={640} height={360} radius={16} color={p.fill} />;
};

export const states = () => {
  const p = usePalette();
  const [status, setStatus] = createSignal<ImageStatus>("loading");
  return (
    <Box direction="row" gap={40} align="center">
      <Image
        src={img("forest-wide.jpg")}
        width={480}
        height={270}
        color={p.fill}
        fadeIn={{ duration: 400 }}
        onStatusChange={setStatus}
        placeholder={
          <Text x={24} y={24} fontSize={30} color={p.subtle}>
            Loading…
          </Text>
        }
      />
      <Image
        src="/images/missing.jpg"
        width={480}
        height={270}
        color={p.fill}
        fallback={
          <Text x={24} y={24} fontSize={30} color={p.subtle}>
            No picture
          </Text>
        }
      />
      <Text fontSize={30} color={p.text}>{`First: ${status()}`}</Text>
    </Box>
  );
};

export const fit = () => {
  const p = usePalette();
  return (
    <Box direction="row" gap={40}>
      <For each={["cover", "contain", "fill"] as const}>{(mode) => <Image src={img("panorama.jpg")} fit={mode} width={360} height={360} color={p.fill} />}</For>
    </Box>
  );
};

export const poster = () => {
  const p = usePalette();
  return (
    <List autofocus gap={32}>
      <For each={titles}>
        {(t) => (
          <Button
            label={t.title}
            width={240}
            height={360}
            style={{
              radius: 12,
              scale: 1,
              border: { width: 0, color: p.accent },
              $focus: { scale: 1.08, border: { width: 4, color: p.accent } },
            }}
            transition={{ scale: { duration: 200 } }}
          >
            <Image src={img(`${t.id}-tall.jpg`)} alt={t.title} width={240} height={360} radius={12} color={p.fill} />
          </Button>
        )}
      </For>
    </List>
  );
};
