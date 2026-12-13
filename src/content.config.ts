import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const entries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/entries' }),
  schema: z.object({
    title: z.string().optional(),
    excerpt: z.string(),
    date: z.coerce.date(),
    issue: z.string(),
    category: z.enum(['aesthetic', 'thought', 'musing', 'japan', 'life']),
    kind: z.enum(['visual', 'note', 'essay']).default('essay'),
    tags: z.array(z.string()).default([]),
    bgmId: z.string().optional(),
    cover: z.string().optional(),
    coverCaption: z.string().optional(),
    featured: z.boolean().default(false),
    sample: z.boolean().default(false),
  }),
});

export const collections = { entries };
