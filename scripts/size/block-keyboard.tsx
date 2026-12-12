// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { OnScreenKeyboard } from "@tvui-kit/block/keyboard";

createRenderer().render(() => <OnScreenKeyboard onInput={() => {}} />);
