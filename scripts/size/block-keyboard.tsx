// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { OnScreenKeyboard } from "@tv-ui/block/keyboard";

createRenderer().render(() => <OnScreenKeyboard onInput={() => {}} />);
