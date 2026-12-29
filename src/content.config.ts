import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({
    title: z.string().trim().min(1),
    description: z.string().optional(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    heroImage: image().optional(),
    heroImageAlt: z.string().optional(),
    heroImageCaption: z.string().optional(),
  }).refine(data => !data.heroImage || data.heroImageAlt?.trim(), {
    path: ['heroImageAlt'], message: 'Describe your cover image.',
  }),
});

export const collections = { blog };
