// Scroll bars, on a desktop browser only: the screen's, and each rail's, grid's and list's. They
// show while the mouse is in use and hide after a remote key (see ./desktop for the two modes). A TV
// gets none: `bars` is undefined there, and the blocks draw no bar.
import { scrollBar } from "@tvui-kit/component/scroll-bar";
import { isDesktop } from "./desktop";

export const bars = isDesktop() ? scrollBar() : undefined;
