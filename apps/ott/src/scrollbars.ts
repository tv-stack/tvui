// Scroll bars, on a desktop browser, a phone or a tablet: the screen's, the grids' and the lists'. The rails draw
// none (the factory's default for a row) but still take the wheel, Shift and sideways swipes. They
// show while the mouse is in use and hide after a remote key (see ./desktop for the two modes), and
// the "Show scroll bars" setting turns them all off (ScrollBarProvider in ./App). A TV gets none:
// `bars` is undefined there, and the blocks draw no bar. On the desktop, press and drag scrolls them
// too, rails included, as carousels on a web page do (`drag`, with the adapter's `dragScroll`).
import { scrollBar } from "@tvui-kit/component/scroll-bar";
import { isDesktop, isTouch } from "./desktop";

// On a phone or a tablet, a swipe scrolls them (with the adapter's `touch`), and a bar shows only
// while its list scrolls, as a phone's own scroll bars do.
export const bars = isDesktop() ? scrollBar({ drag: true }) : isTouch() ? scrollBar({ drag: true, show: "scroll" }) : undefined;
