// vs: plain-button
// The plain Button app with the adapter's reveal (focus brought into view however it lands, and the
// `view` and `onScroll` a long grid makes only its near rows with): what the extension adds.
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { reveal } from "@tv-ui/adapter-solidtv/reveal";
import { Button } from "@tv-ui/component";

createRendererWith([reveal]).render(() => <Button>Play</Button>);
