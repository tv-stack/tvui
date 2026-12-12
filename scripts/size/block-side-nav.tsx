// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { SideNav } from "@tvui-kit/block/side-nav";

createRenderer().render(() => <SideNav items={[{ id: "home", label: "Home" }]} />);
