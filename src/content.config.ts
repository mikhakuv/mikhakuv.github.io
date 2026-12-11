import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const postSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
});

export const collections = {
  works: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
    schema: postSchema,
  }),
  blog: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
    schema: postSchema,
  }),
};
