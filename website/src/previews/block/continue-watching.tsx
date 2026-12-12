// Live versions of the examples on docs/block/continue-watching.
import { ContinueWatchingRail } from "@tvui-kit/block/continue-watching";
import { thumbs } from "./data";

export const usage = () => <ContinueWatchingRail autofocus items={thumbs} width={1600} onSelect={(item) => console.log("resume", item.title)} />;
