import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const learn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/learn' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    draft: z.boolean().default(true),
  }),
});

const favorites = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/favorites' }),
  schema: z.object({
    name: z.string(),
    url: z.string().url(),
    category: z.enum(['vpn', 'email', 'sync', 'distro', 'ai', 'productivity']),
    blurb: z.string(),
    draft: z.boolean().default(true),
  }),
});

export const collections = { learn, favorites };
