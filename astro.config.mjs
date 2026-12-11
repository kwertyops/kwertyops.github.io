// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://kwertyops.github.io/',
  integrations: [sitemap()],
  prefetch: true,
  markdown: {
    shikiConfig: { theme: 'catppuccin-mocha' },
  },
  vite: { plugins: [tailwindcss()] },
});
