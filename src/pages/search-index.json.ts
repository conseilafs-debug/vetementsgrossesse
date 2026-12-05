import { getAllPages, getCategories, pageUrl, kindLabel } from '../lib/content';

export async function GET() {
  const pages = await getAllPages();
  const cats = await getCategories();
  const index = [
    ...pages.map((p) => ({
      t: p.data.title,
      d: p.data.description,
      u: pageUrl(p),
      k: kindLabel(p),
    })),
    ...cats.map((c) => ({
      t: c.data.title,
      d: c.data.description,
      u: `/categories/${c.id}/`,
      k: 'Catégorie',
    })),
  ];
  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
