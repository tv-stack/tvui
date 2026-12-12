// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { PlayerControls } from "@tv-ui/block/player-controls";

createRenderer().render(() => <PlayerControls title="A" playing position={0} duration={60} />);
