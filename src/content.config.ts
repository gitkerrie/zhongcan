import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Content collections — the "format factory" infrastructure.
 * Adding a new dish = dropping a markdown file into src/content/{recipes,stories,guides}/.
 * No code changes needed for dish #2, #3, ...
 */

const recipes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recipes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    dishNameZh: z.string(),
    publishDate: z.coerce.date(),
    updateDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    videoEmbedUrl: z.string().optional(),
    prepTime: z.string(), // e.g. "10 min"
    cookTime: z.string(), // e.g. "15 min"
    totalTime: z.string(), // e.g. "25 min"
    servings: z.string(), // e.g. "2"
    cuisine: z.string(), // e.g. "Hunan"
    difficulty: z.enum(['Easy', 'Medium', 'Hard']),
    // structured ingredient list — powers both the recipe card and Recipe JSON-LD
    ingredients: z.array(
      z.object({
        item: z.string(), // ideal ingredient (English)
        itemZh: z.string().optional(), // Chinese name
        amount: z.string(), // precise quantity, no "to taste"
        // substitution ladder: ideal -> common sub -> western-supermarket fallback
        substitutes: z.array(z.string()).optional(),
      })
    ),
    steps: z.array(z.string()),
    tags: z.array(z.string()).default([]),
  }),
});

const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    dishNameZh: z.string().optional(),
    publishDate: z.coerce.date(),
    heroImage: z.string().optional(),
    region: z.string().optional(), // e.g. "Hunan"
    relatedRecipe: z.string().optional(), // slug of related recipe
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    city: z.string(), // e.g. "New York City"
    citySlug: z.string(), // e.g. "nyc"
    heroImage: z.string().optional(),
    // hyper-local store data — filled in after field research
    stores: z
      .array(
        z.object({
          name: z.string(),
          neighborhood: z.string().optional(),
          address: z.string().optional(),
          notes: z.string().optional(),
        })
      )
      .default([]),
    // ingredient sourcing + substitution ladder (the sticky utility)
    items: z
      .array(
        z.object({
          item: z.string(),
          itemZh: z.string().optional(),
          whatToBuy: z.string(), // what exactly to look for on the shelf
          substitutes: z.array(z.string()), // western-supermarket fallbacks
        })
      )
      .default([]),
    onlineOptions: z.array(z.string()).default([]), // e.g. Yamibuy, Weee!
  }),
});

export const collections = { recipes, stories, guides };
