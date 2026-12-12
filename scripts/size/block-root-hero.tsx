// A block from the package root: tree-shaking keeps only the hero's modules, as from its subpath.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { HeroBanner } from "@tv-ui/block";

createRenderer().render(() => <HeroBanner title="A" />);
