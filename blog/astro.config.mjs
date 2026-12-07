import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://anwarluck.github.io', // change this when the site moves to its own domain
  base: '/blog',
  trailingSlash: 'always',
  outDir: process.env.OUT_DIR || '../dist/blog', // run after the portfolio build, which empties dist/
  integrations: [sitemap()],
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
  vite: { server: { fs: { allow: ['.', '../src'] } } }, // src/tokens.css lives in the portfolio
});
