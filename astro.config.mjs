import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.boutique-woman.fr',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !/mentions-legales|politique-rgpd/.test(page) })],
});
