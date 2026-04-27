import { defineConfig } from 'astro/config';

const basePath = process.env.BASE_PATH || '/';
const siteUrl = process.env.SITE_URL || 'https://example.com';

export default defineConfig({
  site: siteUrl,
  base: basePath,
  trailingSlash: 'always',
});
