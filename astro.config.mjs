import { unified } from '@astrojs/markdown-remark';
import { defineConfig } from 'astro/config';
import remarkExplicitHeadingIds from './src/lib/markdown/remark-explicit-heading-ids.mjs';

export default defineConfig({
  site: 'https://library.thiepn.dev',
  base: '/',
  outDir: './dist/library',
  output: 'static',
  trailingSlash: 'never',
  compressHTML: true,
  markdown: {
    processor: unified({
      remarkPlugins: [remarkExplicitHeadingIds],
    }),
  },
  build: {
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
