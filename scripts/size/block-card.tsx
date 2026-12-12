// One block, from its subpath: only its modules (and the blocks it is built from) may end up in it.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Card } from "@tvui-kit/block/card";

createRenderer().render(() => <Card item={{ id: 1, title: "A" }} />);
