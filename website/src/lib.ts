import { getCollection, type CollectionEntry } from "astro:content";

export type Doc = CollectionEntry<"docs">;
export const GROUPS = ["Guide", "Base", "Component"] as const;

export const href = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;
export const docHref = (doc: Doc) => href(doc.id === "index" ? "/docs" : `/docs/${doc.id}`);

export async function sidebar() {
  const docs = (await getCollection("docs")).sort((a, b) => a.data.order - b.data.order);
  return GROUPS.map((group) => ({ group, items: docs.filter((d) => d.data.group === group) }));
}
