// The styled Input with both menus: they share the menu module.
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { overlay } from "@tv-ui/adapter-solidtv/overlay";
import { rightClick } from "@tv-ui/adapter-solidtv/right-click";
import { clipboard } from "@tv-ui/adapter-solidtv/clipboard";
import { Input } from "@tv-ui/component";
import { contextMenu } from "@tv-ui/component/input/context-menu";
import { touchMenu } from "@tv-ui/component/input/touch-menu";

createRendererWith([overlay, rightClick, clipboard]).render(() => <Input label="Name" extensions={[contextMenu(), touchMenu()]} />);
