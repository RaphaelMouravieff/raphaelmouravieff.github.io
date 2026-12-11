import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://raphaelmouravieff.github.io',
  trailingSlash: 'always',
  integrations: [mdx()],
  redirects: {
    // The French article used to live here; keep old links and shares working.
    '/posts/benchmarks-agents-ia-fiables/': '/fr/posts/benchmarks-agents-ia-fiables/',
    '/research/partial-execution/': '/work/',
    '/posts/welcome/': '/writing/',
    '/posts/': '/writing/',
    '/research/': '/work/',
  },
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
