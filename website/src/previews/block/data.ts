// Sample content for the block previews: made-up titles, and placeholder photos from Lorem Picsum
// (free to use under the Unsplash License), picked by a seed so each title keeps its picture.
import type { CardItem } from "@tvui-kit/block/card";
import type { Season } from "@tvui-kit/block/episodes";

export const photo = (seed: string, width: number, height: number) => `https://picsum.photos/seed/${seed}/${width}/${height}`;

const names = ["Harbor Lights", "The Glass Orchard", "Northern Line", "Quiet Field", "Paper Moons", "Salt and Cedar", "Night Train", "Low Tide", "Copper Sky", "The Long Road"];

export const posters: CardItem[] = names.map((title, i) => ({ id: i, title, image: photo(`poster-${i}`, 240, 360), subtitle: String(2018 + (i % 7)) }));

export const thumbs: CardItem[] = names.map((title, i) => ({
  id: i,
  title,
  image: photo(`thumb-${i}`, 400, 225),
  subtitle: i % 2 ? `S1 · E${i + 1}` : `${20 + i * 3} min left`,
  progress: [0.2, 0.65, 0.4, 0.9, 0, 0.5, 1, 0.3, 0.75, 0.1][i],
}));

const titles = [
  ["Departure", "The Signal", "Tunnels", "Last Stop", "Fog"],
  ["Return", "Crossing", "Ashes", "The Map"],
];

export const seasons: Season[] = titles.map((names, s) => ({
  id: s + 1,
  label: `Season ${s + 1}`,
  episodes: names.map((title, e) => ({
    id: `${s}-${e}`,
    number: e + 1,
    title,
    duration: `${40 + ((s + e) % 4) * 3}m`,
    image: photo(`ep-${s}-${e}`, 400, 225),
    progress: s === 0 && e === 0 ? 1 : s === 0 && e === 1 ? 0.4 : undefined,
  })),
}));
