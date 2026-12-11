import { getCollection } from 'astro:content';
import { EXTRA_WRITING } from './site';

export interface WritingItem {
  date: Date;
  title: string;
  href: string;
  lang: 'en' | 'fr';
  fr?: string; // link to the French translation
}

export const ym = (d: Date) => `${d.getUTCFullYear()}.${String(d.getUTCMonth() + 1).padStart(2, '0')}`;

export async function englishWriting(): Promise<WritingItem[]> {
  const posts = (await getCollection('posts', (p) => !p.data.draft && p.data.lang === 'en'));
  const items: WritingItem[] = posts.map((p) => ({
    date: p.data.date,
    title: p.data.short ?? p.data.title,
    href: `/posts/${p.data.slug}/`,
    lang: 'en',
    fr: p.data.translation ? `/fr/posts/${p.data.translation}/` : undefined,
  }));
  return [...items, ...EXTRA_WRITING].sort((a, b) => +b.date - +a.date);
}

export const postUrl = (p: { data: { lang: string; slug: string } }) =>
  p.data.lang === 'fr' ? `/fr/posts/${p.data.slug}/` : `/posts/${p.data.slug}/`;
