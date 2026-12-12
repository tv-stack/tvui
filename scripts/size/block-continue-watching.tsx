// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { ContinueWatchingRail } from "@tv-ui/block/continue-watching";

createRenderer().render(() => <ContinueWatchingRail items={[{ id: 1, title: "A", progress: 0.5 }]} />);
