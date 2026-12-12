// Live versions of the examples on docs/block/player-controls.
import { createSignal, onCleanup } from "solid-js";
import { Box } from "@tvui-kit/component";
import { PlayerControls } from "@tvui-kit/block/player-controls";
import { Artwork } from "@tvui-kit/block/card";
import { photo } from "./data";

export const usage = () => {
  const [playing, setPlaying] = createSignal(true);
  const [position, setPosition] = createSignal(754);
  const duration = 2640;
  const timer = setInterval(() => playing() && setPosition((p) => Math.min(duration, p + 1)), 1000);
  onCleanup(() => clearInterval(timer));
  return (
    <Box width={1600} height={840}>
      <Artwork src={photo("player-frame", 1600, 840)} width={1600} height={840} radius={0} />
      <PlayerControls
        width={1600}
        height={840}
        title="Harbor Lights"
        subtitle="S1 · E2 · The Signal"
        playing={playing()}
        position={position()}
        duration={duration}
        onPlayPause={() => setPlaying((p) => !p)}
        onSeek={setPosition}
      />
    </Box>
  );
};
