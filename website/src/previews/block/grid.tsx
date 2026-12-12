// Live versions of the examples on docs/block/grid.
import { CardGrid } from "@tv-ui/block/grid";
import { posters } from "./data";

export const usage = () => (
  <CardGrid autofocus title="Dramas" items={posters} columns={6} cardWidth={200} width={1600} height={840} onSelect={(item) => console.log("open", item.title)} />
);
