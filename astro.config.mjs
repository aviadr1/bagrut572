import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeMathGlue from './src/lib/math-glue.mjs';

export default defineConfig({
  site: 'https://bagrut572.onrender.com',
  trailingSlash: 'always',
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [[rehypeKatex, { strict: false, throwOnError: true, minRuleThickness: 0.06 }], rehypeMathGlue],
      smartypants: false,
    }),
  },
  integrations: [mdx(), react()],
});
