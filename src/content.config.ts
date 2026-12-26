import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    minutes: z.number(),
    goals: z.array(z.string()).default([]),
    /** units only: difficulty 1-4 and the single technique taught */
    level: z.number().int().min(1).max(4).optional(),
    technique: z.string().optional(),
  }),
});
export const collections = { lessons };
