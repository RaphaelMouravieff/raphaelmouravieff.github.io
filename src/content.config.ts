import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
    title: z.string(),
    // Short title for lists ("2026.12 Title")
    short: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    lang: z.enum(['en', 'fr']),
    slug: z.string(),
    // slug of the same article in the other language, if any
    translation: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    about: z.array(z.string()).default([]),
    citations: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
});

const posts = defineCollection({ loader: glob({ pattern: '**/*.mdx', base: './src/content/posts' }), schema });
const research = defineCollection({ loader: glob({ pattern: '**/*.mdx', base: './src/content/research' }), schema });

export const collections = { posts, research };
