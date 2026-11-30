import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://numerique-raisonne.fr',
  integrations: [sitemap()],
  image: {
    layout: 'constrained',
    breakpoints: [320, 480, 640, 960, 1280, 1600],
  },
  devToolbar: { enabled: false },
});
