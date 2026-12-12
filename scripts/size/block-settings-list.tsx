// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { SettingsList } from "@tvui-kit/block/settings-list";

createRenderer().render(() => <SettingsList items={[]} />);
