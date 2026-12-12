// Live versions of the examples on docs/block/rail.
import { List } from "@tvui-kit/component";
import { ContentRail } from "@tvui-kit/block/rail";
import { posters, thumbs } from "./data";

export const usage = () => (
  <List orientation="vertical" autofocus gap={40} width={1600}>
    <ContentRail title="Trending now" items={posters} width={1600} onSelect={(item) => console.log("open", item.title)} />
    <ContentRail title="New episodes" variant="landscape" cardWidth={320} items={thumbs} width={1600} />
  </List>
);
