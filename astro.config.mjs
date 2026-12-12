// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Change `site` once the domain is final — it is used for the sitemap, RSS and social previews.
export default defineConfig({
  site: 'https://zanubiadpo.com',
  integrations: [react(), sitemap()],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
