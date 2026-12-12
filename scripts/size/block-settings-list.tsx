// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { SettingsList } from "@tv-ui/block/settings-list";

createRenderer().render(() => <SettingsList items={[]} />);
