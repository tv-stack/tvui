// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { SearchPanel } from "@tv-ui/block/search";

createRenderer().render(() => <SearchPanel query="" onQueryChange={() => {}} results={[]} />);
