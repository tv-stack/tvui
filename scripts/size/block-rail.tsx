// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { ContentRail } from "@tvui-kit/block/rail";

createRenderer().render(() => <ContentRail items={[{ id: 1, title: "A" }]} />);
