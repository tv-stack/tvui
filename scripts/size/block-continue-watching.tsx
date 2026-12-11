// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { ContinueWatchingRail } from "@tvui-kit/block/continue-watching";

createRenderer().render(() => <ContinueWatchingRail items={[{ id: 1, title: "A", progress: 0.5 }]} />);
