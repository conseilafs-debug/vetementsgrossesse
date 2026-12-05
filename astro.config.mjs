// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// URL publique du site. À définir dans Cloudflare Pages (Variables d'environnement : SITE_URL)
// ou à modifier ici une fois l'adresse *.pages.dev connue (puis plus tard, le domaine définitif).
const SITE_URL = process.env.SITE_URL || 'https://vetementsgrossesse.pages.dev';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/recherche/') && !page.includes('/404'),
    }),
  ],
});
