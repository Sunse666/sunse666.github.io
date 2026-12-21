import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Optional cover image path under public/, e.g. "/covers/example.webp". */
    cover: z.string().optional(),
    /** When set, the post body is encrypted and unlocked in the browser. */
    password: z.string().optional(),
    /** Optional clue shown on the lock screen; leaks nothing on its own. */
    passwordHint: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    /** One-line description used by lists and the home page. */
    summary: z.string(),
    /** English title shown on the /en pages; falls back to title. */
    titleEn: z.string().optional(),
    /** English summary shown on the /en pages; falls back to summary. */
    summaryEn: z.string().optional(),
    /** Primary implementation language. */
    lang: z.string(),
    /** Grouping shown on the projects page. */
    category: z.string(),
    repo: z.url().optional(),
    /** URL behind the live demo button. */
    demo: z.url().optional(),
    /** URL embedded in the detail page iframe. */
    embed: z.url().optional(),
    /** Whether the project appears on the home page. */
    featured: z.boolean().default(false),
    /** Sort order, lower first. */
    order: z.number().default(99),
    /** Cover image path under public/, e.g. "/covers/quera.webp". */
    cover: z.string().optional(),
    /** Last update date; shown on cards, detail pages and the archive. */
    updated: z.coerce.date(),
  }),
});

export const collections = { blog, projects };
