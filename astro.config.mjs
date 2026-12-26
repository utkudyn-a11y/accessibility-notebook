import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/consts.js';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/admin/') })],
  build: { format: 'directory' },
  // Astro 7 changed the default to 'jsx', which drops spaces between inline elements. Keep the Astro 5 behaviour so the site looks the same.
  compressHTML: true,
});
