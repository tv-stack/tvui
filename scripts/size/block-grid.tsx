// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { CardGrid } from "@tv-ui/block/grid";

createRenderer().render(() => <CardGrid items={[{ id: 1, title: "A" }]} />);
