// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { CardGrid } from "@tvui-kit/block/grid";

createRenderer().render(() => <CardGrid items={[{ id: 1, title: "A" }]} />);
