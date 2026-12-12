// Live versions of the examples on docs/block/card.
import { List } from "@tvui-kit/component";
import { Card } from "@tvui-kit/block/card";
import { posters, thumbs } from "./data";

export const usage = () => (
  <List autofocus align="start" gap={40}>
    <Card item={posters[0]!} onPress={() => console.log("open", posters[0]!.title)} />
    <Card item={posters[1]!} showText />
    <Card variant="landscape" item={thumbs[1]!} />
    <Card variant="landscape" item={thumbs[2]!} width={320} />
  </List>
);
