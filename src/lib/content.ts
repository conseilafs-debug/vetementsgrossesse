import { getCollection, type CollectionEntry } from 'astro:content';

export type Page = CollectionEntry<'articles'> | CollectionEntry<'guides'>;
export type Category = CollectionEntry<'categories'>;

const byDate = (a: Page, b: Page) =>
  b.data.date.valueOf() - a.data.date.valueOf() || a.data.title.localeCompare(b.data.title, 'fr');

export async function getArticles(): Promise<CollectionEntry<'articles'>[]> {
  return (await getCollection('articles')).sort(byDate) as CollectionEntry<'articles'>[];
}

export async function getGuides(): Promise<CollectionEntry<'guides'>[]> {
  return (await getCollection('guides')).sort(byDate) as CollectionEntry<'guides'>[];
}

export async function getCategories(): Promise<Category[]> {
  return (await getCollection('categories')).sort((a, b) => a.data.ordre - b.data.ordre);
}

export async function getAllPages(): Promise<Page[]> {
  return [...(await getArticles()), ...(await getGuides())];
}

export async function categoryMap(): Promise<Record<string, Category>> {
  const map: Record<string, Category> = {};
  for (const c of await getCategories()) map[c.id] = c;
  return map;
}

export function pageUrl(p: Page): string {
  return p.collection === 'guides' ? `/guides/${p.id}/` : `/articles/${p.id}/`;
}

export function kindLabel(p: Page): string {
  return p.collection === 'guides' ? 'Guide d’achat' : 'Article';
}

export function readingTime(p: Page): number {
  const words = (p.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** Pages complémentaires : celles déclarées dans `related`, complétées par la même catégorie. */
export async function resolveRelated(p: Page, max = 5): Promise<Page[]> {
  const all = await getAllPages();
  const out: Page[] = [];
  for (const id of p.data.related) {
    const found = all.find((x) => x.id === id && !(x.id === p.id && x.collection === p.collection));
    if (found && !out.includes(found)) out.push(found);
  }
  if (out.length < 3) {
    for (const x of all) {
      if (out.length >= max) break;
      if (x === p || out.includes(x)) continue;
      if (x.data.categories.some((c) => p.data.categories.includes(c))) out.push(x);
    }
  }
  return out.slice(0, max);
}

export async function pagesForCategory(categoryId: string): Promise<Page[]> {
  const all = await getAllPages();
  return all.filter((p) => p.data.categories.includes(categoryId));
}
