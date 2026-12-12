import { runWithOwner, type Element } from "solid-js";
import { useLocation } from "@solidjs/router";
import type { ElementNode } from "@solidtv/solid";
import { Box, ThemeProvider, darkTheme } from "@tvui-kit/component";
import { back, bindNavigation, depth } from "./router";
import { useFocusMemory } from "./focus-memory";
import { stage } from "./desktop";
import { ScrollBarProvider } from "@tvui-kit/component/scroll-bar";
import { showScrollBars } from "./state";
import { bars } from "./scrollbars";

/**
 * The app's frame, the router's root layout: one screen at a time (`children`, the route's
 * screen). Back (a remote's Back, Escape or Backspace) that no block handled goes back (see
 * `back` in ./router). Going back to a screen gives the focus back to the control that had it.
 * On a desktop, a phone or a tablet, every block's list gets the app's scroll bar by default (`bar`),
 * so every screen taller than the window scrolls by the wheel, the bar, a drag and a swipe; a TV
 * gets none (`bars` is undefined there).
 */
export function App(props: { children?: Element }) {
  bindNavigation();
  const location = useLocation();
  let frame: ElementNode | undefined;
  useFocusMemory(
    () => frame,
    () => ({ pathname: location.pathname, depth: (location.state as { ott?: number } | null)?.ott ?? depth() }),
  );
  // The focus manager calls key handlers under its owner, where Solid refuses signal writes: run the
  // navigation with none, as the kit's own components run app callbacks.
  const goBack = () => runWithOwner(null, back);
  return (
    <ThemeProvider theme={darkTheme}>
      <ScrollBarProvider enabled={showScrollBars()} bar={bars}>
        <Box ref={(n: ElementNode) => (frame = n)} width={stage.width} height={stage.height} color={darkTheme.colors.background} onBack={goBack} onEscape={goBack}>
          {props.children}
        </Box>
      </ScrollBarProvider>
    </ThemeProvider>
  );
}
