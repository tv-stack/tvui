import { createMemo, createSignal } from "solid-js";
import { Box } from "@tvui-kit/component";
import { SearchPanel } from "@tvui-kit/block/search";
import { titles } from "../data";
import { back, push } from "../router";
import { Shell } from "./Shell";

export function Search() {
  const [query, setQuery] = createSignal("");
  const results = createMemo(() => {
    const q = query().trim().toLowerCase();
    if (!q) return titles.slice(0, 8);
    return titles.filter((t) => t.title.toLowerCase().includes(q) || t.genres.some((g) => g.toLowerCase().startsWith(q)));
  });
  return (
    <Shell section="search">
      <Box x={64} width={1792} height={920}>
        <SearchPanel query={query()} onQueryChange={setQuery} results={results()} columns={5} cardWidth={200} height={900} onBack={back} onSelect={(t) => push({ name: "title", id: t.id })} />
      </Box>
    </Shell>
  );
}
