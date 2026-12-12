// A rail with a scroll bar: what the opt-in bar adds to a block app (block-rail without it shows the
// rail alone holds no scroll bar code).
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { scroll } from "@tvui-kit/adapter-solidtv/scroll";
import { ContentRail } from "@tvui-kit/block/rail";
import { scrollBar } from "@tvui-kit/component/scroll-bar";

createRendererWith([scroll]).render(() => <ContentRail width={1856} items={[{ id: 1, title: "A" }]} scrollBar={scrollBar()} />);
