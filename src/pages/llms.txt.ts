import { getCollection } from 'astro:content';
import { SITE, PROFILES, PUBLICATIONS, SELECTED_WORK } from '../data/site';
import { postUrl } from '../data/writing';

const month = (d: Date) => d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export async function GET() {
  const posts = (await getCollection('posts', (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  const research = await getCollection('research', (p) => !p.data.draft);
  const abs = (u: string) => new URL(u, SITE.url).href;
  const lines = [
    '# Raphaël Mouravieff',
    '',
    '> PhD in natural language processing (Sorbonne University, MLIA team, ISIR, 2025). Research scientist at Polynom, Paris. Works on LLM agents over structured data (tables, SQL, BI) and agent evaluation.',
    '',
    'The site is in English. Some articles are also available in French under /fr/.',
    '',
    '## Pages',
    `- [Home](${abs('/')}): short introduction, selected work, latest writing.`,
    `- [Work](${abs('/work/')}): projects and full list of publications.`,
    `- [About](${abs('/about/')}): bio, experience, education, profiles.`,
    '',
    '## Research overview',
    ...research.map((r) => `- [${r.data.title}](${abs(`/research/${r.data.slug}/`)}): ${r.data.description}`),
    '',
    '## Articles',
    ...posts.map((p) => `- [${p.data.title}](${abs(postUrl(p))}) (${month(p.data.date)}, ${p.data.lang === 'fr' ? 'French' : 'English'}): ${p.data.description}`),
    '',
    '## Projects',
    ...SELECTED_WORK.filter((w) => w.href.startsWith('http') && !w.tag.startsWith('acl')).map((w) => `- [${w.title}](${w.href}): ${w.blurb}`),
    '',
    '## Publications',
    ...PUBLICATIONS.map((p) => {
      const main = p.links.find((l) => l.label === 'paper' || l.label === 'theses.fr' || l.label === 'pdf');
      const t = main ? `[${p.title}](${main.href})` : p.title;
      return `- ${t}, ${p.venue} (${p.year})`;
    }),
    '',
    '## Profiles',
    ...PROFILES.map((p) => `- [${p.label}](${p.href})`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
