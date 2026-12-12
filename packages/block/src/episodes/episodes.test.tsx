import { expect, test, vi } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { Box, type ScrollBarFeature, type ScrollBarSlot } from "@tvui-kit/component";
import { EpisodeList } from ".";

const seasons = [
  { id: 1, label: "Season 1", episodes: [{ id: "1-1", number: 1, title: "Arrival" }] },
  { id: 2, label: "Season 2", episodes: [{ id: "2-1", number: 1, title: "Return" }, { id: "2-2", number: 2, title: "Shore" }] },
];

const episodeLabels = (root: any) => [...root.walk()].filter((n: any) => n.kind === "focusable" && n.label.startsWith("Episode")).map((n: any) => n.label);

test("focusing a season tab shows its episodes; Enter on an episode reports it", async () => {
  const onSeasonChange = vi.fn();
  const onSelect = vi.fn();
  const { root, host } = await mount(() => <EpisodeList seasons={seasons} onSeasonChange={onSeasonChange} onSelect={onSelect} />);
  expect(episodeLabels(root)).toEqual(["Episode 1, Arrival"]);
  root.focus();
  host.key("right");
  expect(onSeasonChange).toHaveBeenCalledWith(2);
  expect(episodeLabels(root)).toEqual(["Episode 1, Return", "Episode 2, Shore"]);
  host.key("down");
  host.key("right");
  host.key("enter");
  expect(onSelect).toHaveBeenCalledWith(seasons[1]!.episodes[1], seasons[1]);
});

test("a controlled season wins", async () => {
  const { root } = await mount(() => <EpisodeList seasons={seasons} season={2} />);
  expect(episodeLabels(root)).toHaveLength(2);
});

test("a scrollBar feature gets the row of episodes", async () => {
  const slots: ScrollBarSlot[] = [];
  const feature: ScrollBarFeature = (slot) => (slots.push(slot), <Box width={1} height={1} />);
  const { root } = await mount(() => (
    <EpisodeList seasons={[{ id: 1, label: "Season 1", episodes: [{ id: "e1", number: 1, title: "Pilot" }] }]} scrollBar={feature} />
  ));
  const slot = slots[0]!;
  const rows = [...root.walk()].filter((n) => n.kind === "list" && n.props.orientation === "horizontal");
  expect(slot.target()).toBe(rows[1]);
  expect([slot.orientation, slot.x, slot.width]).toEqual(["horizontal", 0, 1792]);
});
