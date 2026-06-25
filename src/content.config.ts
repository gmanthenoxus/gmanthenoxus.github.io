import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/*
  Content collections for the Noxus site. Stubs for now; real content
  migrates from /legacy in Phase 2. Empty folders build fine.
  Status taxonomy is honest: shipped (live), building (active),
  planned (queued), idea (not committed to).
*/

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    domain: z.string().optional(),
    status: z.enum(['shipped', 'building', 'planned', 'idea']).default('idea'),
    featured: z.boolean().default(false),
    liveUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
    date: z.coerce.date().optional(),
  }),
});

const passions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/passions' }),
  schema: z.object({
    name: z.string(),
    emoji: z.string().optional(),
    blurb: z.string(),
    order: z.number().default(0),
    tagline: z.string().optional(),
    stats: z
      .array(z.object({ label: z.string(), value: z.string(), note: z.string().optional() }))
      .default([]),
    favorites: z
      .array(
        z.object({
          title: z.string(),
          rating: z.number().optional(),
          tags: z.array(z.string()).default([]),
          why: z.string(),
          meta: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
        })
      )
      .default([]),
    trivia: z
      .array(
        z.object({
          question: z.string(),
          options: z.array(z.object({ text: z.string(), correct: z.boolean().default(false) })),
          explanation: z.string().optional(),
        })
      )
      .default([]),
    links: z
      .array(z.object({ name: z.string(), url: z.string(), note: z.string().optional() }))
      .default([]),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, passions, posts };
