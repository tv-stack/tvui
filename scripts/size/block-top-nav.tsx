// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { TopNav } from "@tv-ui/block/top-nav";

createRenderer().render(() => <TopNav items={[{ id: "home", label: "Home" }]} />);
