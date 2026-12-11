// The styled Input with both menus: they share the menu module.
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { overlay } from "@tvui-kit/adapter-solidtv/overlay";
import { rightClick } from "@tvui-kit/adapter-solidtv/right-click";
import { clipboard } from "@tvui-kit/adapter-solidtv/clipboard";
import { Input } from "@tvui-kit/component";
import { contextMenu } from "@tvui-kit/component/input/context-menu";
import { touchMenu } from "@tvui-kit/component/input/touch-menu";

createRendererWith([overlay, rightClick, clipboard]).render(() => <Input label="Name" extensions={[contextMenu(), touchMenu()]} />);
