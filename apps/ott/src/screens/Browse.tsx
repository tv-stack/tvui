import { Show, createSignal, onCleanup } from "solid-js";
import { Box } from "@tvui-kit/component";
import { CardGrid } from "@tvui-kit/block/grid";
import { LoadingState } from "@tvui-kit/block/states";
import { movies, series, type Title } from "../data";
import { paths, push } from "../router";
import { Shell } from "./Shell";
import { inset, stage } from "../desktop";

// Cards keep their size on a wider stage and the grid adds columns, as many as fit inside the safe
// area with the list's gap (spacing.md, 24) between them: 7 on a 1920 stage.
const cardWidth = 220;
// Space between rows: the grid's own (spacing.lg, 40) less the page list's gap (spacing.sm, 16).
const rowGap = 24;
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
      {/* One page scroller, as on Home: the grid's rows join the screen's list (flat), so the bar and
          the title scroll away with them, and the page's scroll bar, the wheel and the keys move it all. */}
      <Show
        when={loaded()}
        fallback={
          <Box x={inset}>
            <LoadingState layout="grid" rows={2} count={columns} cardWidth={cardWidth} label={`Loading ${props.kind}`} />
          </Box>
        }
      >
        <CardGrid
          flat
          x={inset}
          autofocus
          title={props.kind === "movies" ? "All movies" : "All series"}
          items={items()}
          columns={columns}
          cardWidth={cardWidth}
          showText
          rowGap={rowGap}
          onSelect={(t: Title) => push(paths.title(t.id))}
        />
      </Show>
    </Shell>
  );
}
