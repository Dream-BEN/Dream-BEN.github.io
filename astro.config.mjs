// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import sirv from 'sirv';

export default defineConfig({
  // GitHub Pages 自定义域名；可通过 SITE_URL 环境变量临时覆盖。
  site: process.env.SITE_URL || 'https://www.yildat.top',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404'),
      namespaces: { news: false, xhtml: false },
    }),
  ],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
  vite: {
    plugins: [
      {
        name: 'pagefind-dev-index',
        configureServer(server) {
          const path = fileURLToPath(new URL('./dist/pagefind', import.meta.url));
          server.middlewares.use('/pagefind', sirv(path, { dev: true, etag: true }));
        },
      },
    ],
  },
});
