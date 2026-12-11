// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { EmptyState } from "@tvui-kit/block/states";

createRenderer().render(() => <EmptyState title="Nothing here" />);
