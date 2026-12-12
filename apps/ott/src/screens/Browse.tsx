import { Show, createSignal, onCleanup } from "solid-js";
import { Box } from "@tvui-kit/component";
import { CardGrid } from "@tvui-kit/block/grid";
import { LoadingState } from "@tvui-kit/block/states";
import { movies, series, type Title } from "../data";
import { push } from "../router";
import { Shell } from "./Shell";
import { bars } from "../scrollbars";

/** A category: all the movies or all the series, in a grid. Shows a skeleton while it "loads". */
export function Browse(props: { kind: "movies" | "series" }) {
  const [loaded, setLoaded] = createSignal(false);
  // The catalog is local: a short delay stands in for a request, to show the loading state.
  const timer = setTimeout(() => setLoaded(true), 700);
  onCleanup(() => clearTimeout(timer));
  const items = () => (props.kind === "movies" ? movies : series);
  return (
    <Shell section={props.kind} focusNav>
      <Box x={64} width={1856} height={900}>
        <Show when={loaded()} fallback={<LoadingState layout="grid" rows={2} count={7} cardWidth={220} label={`Loading ${props.kind}`} />}>
          <CardGrid
            autofocus
            title={props.kind === "movies" ? "All movies" : "All series"}
            items={items()}
            columns={7}
            cardWidth={220}
            showText
            width={1856}
            height={900}
            scrollBar={bars}
            onSelect={(t: Title) => push({ name: "title", id: t.id })}
          />
        </Show>
      </Box>
    </Shell>
  );
}
