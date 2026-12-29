import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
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
