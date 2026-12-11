import { getCollection, type CollectionEntry } from "astro:content";

export type Doc = CollectionEntry<"docs">;
export type Group = Doc["data"]["group"];

// The site has three sections, one per group: the guide under /docs, each package under its own path.
export const SECTIONS = {
  Guide: { path: "docs", label: "Docs" },
  Base: { path: "base", label: "Base" },
  Component: { path: "components", label: "Components" },
} as const satisfies Record<Group, { path: string; label: string }>;

export const href = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;

// A doc's path inside its section: content/base/button.md is "button", an index.md is "" (the
// section's landing page).
export const docSlug = (doc: Doc) =>
  doc.id.replace(/^(base|component)(\/|$)/, "").replace(/(^|\/)index$/, "");
export const docHref = (doc: Doc) =>
  href(
    `/${SECTIONS[doc.data.group].path}${docSlug(doc) ? `/${docSlug(doc)}` : ""}`,
  );

/** The docs of one section, in sidebar order. */
export async function section(group: Group) {
  return (await getCollection("docs"))
    .filter((d) => d.data.group === group)
    .sort((a, b) => a.data.order - b.data.order);
}
