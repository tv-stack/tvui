// The player controls with click-and-drag seeking: the opt-in module joins the player's own.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { PlayerControls } from "@tvui-kit/block/player-controls";
import { pointerSeek } from "@tvui-kit/block/player-controls/pointer-seek";

createRenderer().render(() => <PlayerControls title="A" playing position={0} duration={60} timelineExtensions={[pointerSeek()]} />);
