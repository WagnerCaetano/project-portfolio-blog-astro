// @ts-check
import { readFileSync, readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/** Post slug -> last meaningful change, taken from frontmatter (`updatedDate`, else `date`). */
const postsDir = new URL('./src/content/blog/', import.meta.url);
const lastmodBySlug = new Map(
  readdirSync(postsDir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const frontmatter = readFileSync(new URL(file, postsDir), 'utf8').split(/^---\s*$/m)[1] ?? '';
      const field = (/** @type {string} */ name) =>
        frontmatter.match(new RegExp(`^${name}:\\s*['"]?([^'"\\s]+)`, 'm'))?.[1];
      return [file.replace(/\.md$/, ''), field('updatedDate') ?? field('date')];
    }),
);

// https://astro.build/config
export default defineConfig({
  site: 'https://wagnercaetano.github.io',
  base: '/project-portfolio-blog-astro',
  // GitHub Pages serves directory URLs with a trailing slash and 301s the rest.
  trailingSlash: 'always',
  integrations: [
    sitemap({
      serialize(item) {
        const slug = item.url.match(/\/blog\/([^/]+)\/$/)?.[1];
        const lastmod = slug && lastmodBySlug.get(slug);
        return lastmod ? { ...item, lastmod: new Date(lastmod).toISOString() } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  output: 'static',
  compressHTML: true,
  build: {
    format: 'directory',
    assets: 'assets',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
