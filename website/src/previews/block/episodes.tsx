// Live versions of the examples on docs/block/episodes.
import { EpisodeList } from "@tvui-kit/block/episodes";
import { seasons } from "./data";

export const usage = () => <EpisodeList seasons={seasons} width={1600} onSelect={(episode) => console.log("play", episode.title)} />;
