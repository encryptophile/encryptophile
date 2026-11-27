import { defineCollection, z } from 'astro:content';

const learn = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    draft: z.boolean().default(true),
  }),
});

const favorites = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    url: z.string().url(),
    category: z.enum(['vpn', 'email', 'sync', 'distro', 'ai']),
    blurb: z.string(),
    draft: z.boolean().default(true),
  }),
});

export const collections = { learn, favorites };
