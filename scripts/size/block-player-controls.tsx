// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { PlayerControls } from "@tvui-kit/block/player-controls";

createRenderer().render(() => <PlayerControls title="A" playing position={0} duration={60} />);
