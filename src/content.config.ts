import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Products collection.
 * Maps to the former `Prodotti/{B2B,B2C,Altri}/Prodotto` backbone.
 */
const products = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/products" }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      summary: z.string().min(1),
      category: z.enum(["B2B", "B2C", "Altri"]),
      featured: z.boolean().default(false),
      status: z.enum(["active", "coming-soon", "archived"]).default("active"),
      order: z.number().int().nonnegative().default(0),
      heroImage: image().optional(),
      heroImageAlt: z.string().optional(),
      seo: z
        .object({
          title: z.string().optional(),
          description: z.string().optional(),
        })
        .optional(),
    }),
});

/**
 * Legal collection.
 * Maps to the former `Footer/Privacy Policy` and `Footer/Cookie Policy` backbone.
 */
const legal = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/legal" }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    updatedAt: z.coerce.date().optional(),
  }),
});

export const collections = {
  products,
  legal,
};
