// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://estudioverde.com.ar',
  output: 'static',
  integrations: [sitemap()],
});
