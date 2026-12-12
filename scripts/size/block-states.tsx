// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { EmptyState } from "@tv-ui/block/states";

createRenderer().render(() => <EmptyState title="Nothing here" />);
