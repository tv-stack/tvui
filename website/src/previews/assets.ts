// The sample pictures the previews show, from public/images (drawn for these docs).
const base = (import.meta.env?.BASE_URL ?? "/").replace(/\/$/, "");

/** The address of a sample picture: `img("aurora-wide.jpg")`. */
export const img = (name: string) => `${base}/images/${name}`;

/** Sample titles with a wide (16:9) and a tall (2:3) poster. */
export const titles = [
  { id: "aurora", title: "Aurora" },
  { id: "desert", title: "Dune Sea" },
  { id: "ocean", title: "Deep Blue" },
  { id: "forest", title: "Highlands" },
  { id: "city", title: "Night City" },
] as const;

/** Sample people with a picture. */
export const people = [
  { name: "Ada Lovelace", src: img("person-1.jpg") },
  { name: "Grace Hopper", src: img("person-2.jpg") },
  { name: "Alan Turing", src: img("person-3.jpg") },
  { name: "Katherine Johnson", src: img("person-4.jpg") },
  { name: "Linus Torvalds", src: img("person-5.jpg") },
  { name: "Margaret Hamilton", src: img("person-6.jpg") },
];
