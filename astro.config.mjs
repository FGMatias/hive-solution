// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hivesoluciones.com',
  integrations: [
    sitemap({
      // The 404 and region-specific /es routes are not pages to index.
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return !pathname.includes('/404') && pathname !== '/es' && !pathname.startsWith('/es/');
      },
    }),
  ],
});
