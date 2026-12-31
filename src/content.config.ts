import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blogs = defineCollection({
  loader: glob({
    base: './src/content/blogs',
    pattern: '**/*.md',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    author: z.string().default('Deeq Ali'),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.string().optional(),
  }),
});

export const collections = { blogs };