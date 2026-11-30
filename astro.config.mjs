import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://numerique-raisonne.fr',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
