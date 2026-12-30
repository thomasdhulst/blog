import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// typographie française : pas de « : » ni de « ? » renvoyé seul à la ligne
const fr = z.string().transform((s) => s.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'));

const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: z.object({
    title: fr,
    description: z.string(),
    date: z.coerce.date(),
    tag: z.string(),
    // ce que la lectrice ou le lecteur peut essayer après l'article
    essayer: fr.optional(),
    // notions reliées sur la carte du ciel
    notions: z.array(z.string()).min(1),
    // adresse de l'original quand l'article vient d'un autre blog
    canonical: z.url().optional(),
  }),
});

export const collections = { articles };
