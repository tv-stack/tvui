// Live versions of the examples on docs/block/search.
import { createMemo, createSignal } from "solid-js";
import { SearchPanel } from "@tvui-kit/block/search";
import { posters } from "./data";

export const usage = () => {
  const [query, setQuery] = createSignal("");
  const results = createMemo(() => posters.filter((p) => p.title.toLowerCase().includes(query().toLowerCase())));
  return <SearchPanel width={1600} height={840} columns={4} query={query()} onQueryChange={setQuery} results={results()} onSelect={(item) => console.log("open", item.title)} />;
};
