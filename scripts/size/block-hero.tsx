// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { HeroBanner } from "@tv-ui/block/hero";

createRenderer().render(() => <HeroBanner title="A" />);
