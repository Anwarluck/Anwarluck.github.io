import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: process.env.POSTS_DIR || './posts' }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.date(),
    updated: z.date().optional(),
    tags: z.array(z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Tags are lowercase with hyphens, e.g. power-platform')).min(1),
    source: z.url({ protocol: /^https?$/ }).optional(),
    cover: image().optional(),
    coverCredit: z.string().optional(),
    draft: z.boolean().default(false),
  }).strict(), // catches typos such as "drafts: true", which would publish the post
});

export const collections = { posts };
