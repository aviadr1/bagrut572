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
/** "הרעיון הגדול": theory and meaning. Id is a lesson id (one piece per lesson) or a topic id (its opening piece). */
const ideas = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/ideas' }),
  schema: z.object({
    title: z.string(),
    /** the puzzle the piece answers, shown under the title and in links to it; $math$ allowed */
    question: z.string(),
    sources: z.array(z.object({ title: z.string(), url: z.url() })).min(1),
  }),
});
export const collections = { lessons, ideas };
