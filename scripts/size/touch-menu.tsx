// The styled Input with the touch selection menu: the opt-in module, and the adapter's overlay.
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { overlay } from "@tv-ui/adapter-solidtv/overlay";
import { clipboard } from "@tv-ui/adapter-solidtv/clipboard";
import { Input } from "@tv-ui/component";
import { touchMenu } from "@tv-ui/component/input/touch-menu";

createRendererWith([overlay, clipboard]).render(() => <Input label="Name" extensions={[touchMenu()]} />);
