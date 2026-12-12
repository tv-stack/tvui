// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { ProfilePicker } from "@tvui-kit/block/profile-picker";

createRenderer().render(() => <ProfilePicker profiles={[{ id: 1, name: "A" }]} onSelect={() => {}} />);
