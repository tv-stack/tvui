// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Card } from "@tv-ui/block/card";

createRenderer().render(() => <Card item={{ id: 1, title: "A" }} />);
