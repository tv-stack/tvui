import { Show, runWithOwner } from "solid-js";
import { Box, ThemeProvider, darkTheme } from "@tvui-kit/component";
import { back, route, type Route } from "./router";
import { Home } from "./screens/Home";
import { Browse } from "./screens/Browse";
import { TitleScreen } from "./screens/TitleScreen";
import { Player } from "./screens/Player";
import { Search } from "./screens/Search";
import { Settings } from "./screens/Settings";
import { Message } from "./screens/Message";
import { Profiles } from "./screens/Profiles";
import { stage } from "./desktop";
import { ScrollBarProvider } from "@tvui-kit/component/scroll-bar";
import { showScrollBars } from "./state";

function Screen(props: { route: Route }) {
  const r = props.route;
  switch (r.name) {
    case "profiles":
      return <Profiles />;
    case "home":
      return <Home />;
    case "movies":
    case "series":
      return <Browse kind={r.name} />;
    case "search":
      return <Search />;
    case "settings":
      return <Settings />;
    case "title":
      return <TitleScreen id={r.id} />;
    case "player":
      return <Player id={r.id} episodeId={r.episodeId} />;
    case "message":
      return <Message kind={r.kind} />;
  }
}

/**
 * The app: one screen at a time, remounted on every navigation so it takes focus with `autofocus`.
 * Back (a remote's Back, Escape or Backspace) that no block handled pops the screen stack.
 */
export function App() {
  // The focus manager calls key handlers under its owner, where Solid refuses signal writes: run the
  // navigation with none, as the kit's own components run app callbacks.
  const goBack = () => runWithOwner(null, back);
  return (
    <ThemeProvider theme={darkTheme}>
      <ScrollBarProvider enabled={showScrollBars()}>
        <Box width={stage.width} height={stage.height} color={darkTheme.colors.background} onBack={goBack} onEscape={goBack}>
          <Show when={route()} keyed>
            {(r) => <Screen route={r} />}
          </Show>
        </Box>
      </ScrollBarProvider>
    </ThemeProvider>
  );
}
