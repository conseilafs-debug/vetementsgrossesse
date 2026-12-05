import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const produit = z.object({
  nom: z.string(),
  /** mots-clés de la recherche Amazon.fr */
  q: z.string(),
  description: z.string(),
  avantages: z.array(z.string()).min(2),
  verifier: z.array(z.string()).min(2),
  profil: z.string(),
});

const faqItem = z.object({ q: z.string(), a: z.string() });

const pageSchema = z.object({
  title: z.string(),
  description: z.string(),
  categories: z.array(z.string()).min(1),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  illustration: z.string().optional(),
  illustrationAlt: z.string().optional(),
  illustrationCaption: z.string().optional(),
  produits: z.array(produit).default([]),
  faq: z.array(faqItem).default([]),
  /** identifiants (noms de fichiers) d'articles ou de guides à recommander */
  related: z.array(z.string()).default([]),
  /** identifiant du guide d'achat associé (articles) */
  guide: z.string().optional(),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: pageSchema,
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: pageSchema,
});

const categories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/categories' }),
  schema: z.object({
    title: z.string(),
    short: z.string(),
    description: z.string(),
    ordre: z.number(),
    conseils: z.array(z.string()).min(3),
    amazonQuery: z.string(),
    amazonLabel: z.string(),
    illustration: z.string().optional(),
    illustrationAlt: z.string().optional(),
  }),
});

export const collections = { articles, guides, categories };
