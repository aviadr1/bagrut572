import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { lessonSchema, ideaSchema, proofSchema } from './data/document-schema';

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lessons' }),
  schema: lessonSchema,
});
const ideas = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/ideas' }),
  schema: ideaSchema,
});
const formulas = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/formulas' }),
  schema: proofSchema,
});
export const collections = { lessons, ideas, formulas };
