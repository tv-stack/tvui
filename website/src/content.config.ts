import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const docs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/docs" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    group: z.enum(["Guide", "Base", "Component", "Block"]),
    order: z.number(),
    status: z.enum(["available", "coming-soon"]).default("available"),
  }),
});

export const collections = { docs };
