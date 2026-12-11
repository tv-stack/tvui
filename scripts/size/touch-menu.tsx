// The styled Input with the touch selection menu: the opt-in module, and the adapter's overlay.
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { overlay } from "@tvui-kit/adapter-solidtv/overlay";
import { clipboard } from "@tvui-kit/adapter-solidtv/clipboard";
import { Input } from "@tvui-kit/component";
import { touchMenu } from "@tvui-kit/component/input/touch-menu";

createRendererWith([overlay, clipboard]).render(() => <Input label="Name" extensions={[touchMenu()]} />);
