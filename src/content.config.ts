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
/** "Why is it true?": one page per formula, or per small family that shares one idea. Id is the slug of /formulas/<slug>/. */
const formulas = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/formulas' }),
  schema: z.object({
    title: z.string(),
    /** the puzzle that the page solves; $math$ allowed */
    question: z.string(),
    /** titles of the formulas in data/formulas.ts that the page explains */
    formulas: z.array(z.string()).min(1),
    /** the unit that teaches how to use it; gives the topic, the practice and the idea page */
    unit: z.string(),
    order: z.number(),
    /** for claims about the world */
    sources: z.array(z.object({ title: z.string(), url: z.url() })).default([]),
  }),
});
export const collections = { lessons, ideas, formulas };
