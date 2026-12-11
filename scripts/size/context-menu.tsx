// The styled Input with the right-click menu: the opt-in module, and the adapter's overlay and right clicks.
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { overlay } from "@tvui-kit/adapter-solidtv/overlay";
import { rightClick } from "@tvui-kit/adapter-solidtv/right-click";
import { clipboard } from "@tvui-kit/adapter-solidtv/clipboard";
import { Input } from "@tvui-kit/component";
import { contextMenu } from "@tvui-kit/component/input/context-menu";

createRendererWith([overlay, rightClick, clipboard]).render(() => <Input label="Name" extensions={[contextMenu()]} />);
