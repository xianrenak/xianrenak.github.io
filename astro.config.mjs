import { defineConfig } from 'astro/config';

const url = new URL(process.env.SITE_URL || 'https://xianrenak.github.io/');
export default defineConfig({
  site: url.origin,
  base: url.pathname,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
