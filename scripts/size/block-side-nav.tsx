// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { SideNav } from "@tv-ui/block/side-nav";

createRenderer().render(() => <SideNav items={[{ id: "home", label: "Home" }]} />);
