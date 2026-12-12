// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { ProfilePicker } from "@tv-ui/block/profile-picker";

createRenderer().render(() => <ProfilePicker profiles={[{ id: 1, name: "A" }]} onSelect={() => {}} />);
