// A block from the package root: tree-shaking keeps only the hero's modules, as from its subpath.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { HeroBanner } from "@tvui-kit/block";

createRenderer().render(() => <HeroBanner title="A" />);
