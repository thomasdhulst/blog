// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://thomasdhulst.github.io',
  base: '/blog',
  markdown: { shikiConfig: { theme: 'css-variables' } },
});
