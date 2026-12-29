import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Name of one of my public GitHub repositories, e.g. `study-java-bff-jvm-tuning` */
    repo: z.string().optional(),
    coverImage: z.string().optional(),
    published: z.boolean().default(true),
  }),
});

export const collections = { blog };
