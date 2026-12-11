# raphaelmouravieff.github.io

Personal site, built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Where things live

| What | Where |
| --- | --- |
| Home, about, work, writing pages | `src/pages/*.astro` |
| Bio facts, publications, selected work, contacts | `src/data/site.ts` |
| Articles (English) | `src/content/posts/en/*.mdx` → `/posts/<slug>/` |
| Articles (French translations) | `src/content/posts/fr/*.mdx` → `/fr/posts/<slug>/` |
| Research overview | `src/content/research/*.mdx` → `/research/<slug>/` |
| Interactive pieces used in articles | `src/components/` (`GraderDemo`, `ScoreChart`, `Callout`, `Questions`…) |
| RSS, sitemap, llms.txt, robots.txt | `src/pages/index.xml.ts`, `sitemap.xml.ts`, `llms.txt.ts`, `robots.txt.ts` (generated) |
| Static files (images, Google verification) | `public/` |

## Writing a new article

1. Copy an existing `.mdx` in `src/content/posts/en/`, change the front matter (`title`, `description`, `date`, `slug`).
2. If there is a French version, give both files a `translation:` field pointing at each other's slug.
3. Literal curly braces must be written `{'{}'}` in MDX.
