import { createMemo, createSignal } from "solid-js";
import { Box } from "@tvui-kit/component";
import { SearchPanel } from "@tvui-kit/block/search";
import { titles } from "../data";
import { back, paths, push } from "../router";
import { Shell } from "./Shell";
import { inset, stage } from "../desktop";

// The results add columns on a wider stage: 5 on a 1920 stage, beside the keyboard.
const columns = 5 + Math.floor((stage.width - 1920) / 240);

export function Search() {
  const [query, setQuery] = createSignal("");
  const results = createMemo(() => {
    const q = query().trim().toLowerCase();
    // Without a query, the most popular: enough to scroll on any screen.
    if (!q) return titles.slice(0, 40);
    return titles.filter((t) => t.title.toLowerCase().includes(q) || t.genres.some((g) => g.toLowerCase().startsWith(q)));
  });
  return (
    <Shell section="search">
      <Box x={inset} width={stage.width - 2 * inset} height={stage.height - 160}>
        <SearchPanel query={query()} onQueryChange={setQuery} results={results()} columns={columns} cardWidth={200} width={stage.width - 2 * inset} height={stage.height - 180} onBack={back} onSelect={(t) => push(paths.title(t.id))} />
      </Box>
    </Shell>
  );
}
