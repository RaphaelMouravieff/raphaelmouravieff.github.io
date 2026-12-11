import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
import { postUrl } from '../data/writing';

const day = (d: Date) => d.toISOString().slice(0, 10);

export async function GET() {
  const posts = await getCollection('posts', (p) => !p.data.draft);
  const research = await getCollection('research', (p) => !p.data.draft);
  const latest = posts.reduce((m, p) => (p.data.date > m ? p.data.date : m), new Date('2026-12-01'));
  type U = { loc: string; lastmod: string; alt?: { lang: string; href: string }[] };
  const urls: U[] = [
    { loc: '/', lastmod: day(latest) },
    { loc: '/work/', lastmod: day(latest) },
    { loc: '/writing/', lastmod: day(latest) },
    { loc: '/about/', lastmod: day(latest) },
    { loc: '/fr/', lastmod: day(latest) },
    ...research.map((r) => ({ loc: `/research/${r.data.slug}/`, lastmod: day(r.data.updated ?? r.data.date) })),
    ...posts.map((p) => {
      const self = postUrl(p);
      const other = p.data.translation
        ? p.data.lang === 'fr' ? `/posts/${p.data.translation}/` : `/fr/posts/${p.data.translation}/`
        : undefined;
      return {
        loc: self,
        lastmod: day(p.data.updated ?? p.data.date),
        alt: other ? [{ lang: p.data.lang, href: self }, { lang: p.data.lang === 'fr' ? 'en' : 'fr', href: other }] : undefined,
      };
    }),
  ];
  const abs = (u: string) => new URL(u, SITE.url).href;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    (u) => `  <url>
    <loc>${abs(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>${(u.alt ?? [])
      .map((a) => `\n    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${abs(a.href)}"/>`)
      .join('')}
  </url>`,
  )
  .join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
