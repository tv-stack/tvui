// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { TopNav } from "@tvui-kit/block/top-nav";

createRenderer().render(() => <TopNav items={[{ id: "home", label: "Home" }]} />);
