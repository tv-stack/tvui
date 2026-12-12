// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { EpisodeList } from "@tv-ui/block/episodes";

createRenderer().render(() => <EpisodeList seasons={[{ id: 1, label: "Season 1", episodes: [] }]} />);
