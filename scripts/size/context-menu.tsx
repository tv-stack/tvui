// The styled Input with the right-click menu: the opt-in module, and the adapter's overlay and right clicks.
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { overlay } from "@tv-ui/adapter-solidtv/overlay";
import { rightClick } from "@tv-ui/adapter-solidtv/right-click";
import { clipboard } from "@tv-ui/adapter-solidtv/clipboard";
import { Input } from "@tv-ui/component";
import { contextMenu } from "@tv-ui/component/input/context-menu";

createRendererWith([overlay, rightClick, clipboard]).render(() => <Input label="Name" extensions={[contextMenu()]} />);
