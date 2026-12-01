import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const products = defineCollection({
  loader: glob({ base: "./src/content/products", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    learningObjectives: z.array(z.string()).default([]),
    learningApplications: z.array(z.string()).default([]),
    specifications: z.array(z.string()).default([]),
    order: z.number().default(0),
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { products };
