import { Show, createSignal, onCleanup } from "solid-js";
import { Box } from "@tvui-kit/component";
import { CardGrid } from "@tvui-kit/block/grid";
import { LoadingState } from "@tvui-kit/block/states";
import { movies, series, type Title } from "../data";
import { paths, push } from "../router";
import { Shell } from "./Shell";
import { bars } from "../scrollbars";
import { inset, stage } from "../desktop";

// Cards keep their size on a wider stage and the grid adds columns, as many as fit inside the safe
// area with the list's gap (spacing.md, 24) between them: 7 on a 1920 stage.
const cardWidth = 220;
const columns = Math.floor((stage.width - 2 * inset + 24) / (cardWidth + 24));

/** A category: all the movies or all the series, in a grid. Shows a skeleton while it "loads". */
export function Browse(props: { kind: "movies" | "series" }) {
  const [loaded, setLoaded] = createSignal(false);
  // The catalog is local: a short delay stands in for a request, to show the loading state.
  const timer = setTimeout(() => setLoaded(true), 700);
  onCleanup(() => clearTimeout(timer));
  const items = () => (props.kind === "movies" ? movies : series);
  return (
    <Shell section={props.kind} focusNav>
      <Box x={inset} width={stage.width - inset} height={stage.height - 180}>
        <Show when={loaded()} fallback={<LoadingState layout="grid" rows={2} count={columns} cardWidth={cardWidth} label={`Loading ${props.kind}`} />}>
          <CardGrid
            autofocus
            title={props.kind === "movies" ? "All movies" : "All series"}
            items={items()}
            columns={columns}
            cardWidth={cardWidth}
            showText
            width={stage.width - inset}
            height={stage.height - 180}
            scrollBar={bars}
            onSelect={(t: Title) => push(paths.title(t.id))}
          />
        </Show>
      </Box>
    </Shell>
  );
}
