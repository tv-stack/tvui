// Live versions of the examples on docs/component/checkbox.
import { createSignal, For } from "solid-js";
import { Checkbox, List } from "@tvui-kit/component";

export const usage = () => <Checkbox autofocus label="Remember me on this TV" defaultPressed />;

export const controlled = () => {
  const [genres, setGenres] = createSignal<string[]>([]);
  const has = (g: string) => genres().includes(g);
  const set = (g: string, on: boolean) => setGenres((list) => (on ? [...list, g] : list.filter((x) => x !== g)));
  return (
    <List orientation="vertical" autofocus>
      <For each={["Drama", "Comedy", "Documentary"]}>
        {(genre) => <Checkbox label={genre} pressed={has(genre)} onPressedChange={(on) => set(genre, on)} />}
      </For>
    </List>
  );
};
