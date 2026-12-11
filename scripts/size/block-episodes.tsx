// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { EpisodeList } from "@tvui-kit/block/episodes";

createRenderer().render(() => <EpisodeList seasons={[{ id: 1, label: "Season 1", episodes: [] }]} />);
