import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.iso.datetime({
      offset: true,
      error: '请填写带时区的发布时间，例如 "2027-01-01T15:30:00+08:00"',
    }).transform(value => new Date(value)),
    summary: z.string(),
    cover: z.string().default('forge/city.png'),
    coverAlt: z.string().default(''),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});
export const collections = { posts };
