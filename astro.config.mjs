import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jichanglol.xyz',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/go/'),
    }),
  ],
});
