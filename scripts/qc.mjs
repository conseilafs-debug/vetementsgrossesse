// Contrôle qualité du build : node scripts/qc.mjs (après npm run build)
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const TAG = 'amalys-21';
if (!fs.existsSync(DIST)) {
  console.error('dist/ introuvable : lancez d’abord npm run build');
  process.exit(1);
}

function walk(dir) {
  const out = [];
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const files = walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const rel = (f) => path.relative(DIST, f);

const exists = (urlPath) => {
  let p = decodeURIComponent(urlPath.split('#')[0].split('?')[0]);
  if (!p) return true;
  const base = path.join(DIST, p);
  if (fs.existsSync(base) && fs.statSync(base).isFile()) return true;
  if (fs.existsSync(path.join(base, 'index.html'))) return true;
  return false;
};

let amazonLinks = 0;
let jsonld = 0;

for (const f of htmlFiles) {
  const name = rel(f);
  const html = fs.readFileSync(f, 'utf8');
  const is404 = name === '404.html';

  // H1 unique
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(`${name} : ${h1} balise(s) H1`);

  // title / description / canonical
  if (!/<title>[^<]{5,}<\/title>/.test(html)) err(`${name} : title manquant`);
  if (!/<meta name="description" content="[^"]{20,}"/.test(html)) err(`${name} : meta description manquante`);
  if (!is404 && !/<link rel="canonical" href="https?:\/\/[^"]+"/.test(html)) err(`${name} : canonical manquant`);
  if (!/property="og:title"/.test(html)) err(`${name} : og:title manquant`);

  // pas de photo
  if (/<img[\s>]/i.test(html)) err(`${name} : balise <img> détectée`);

  // JSON-LD valide
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    jsonld++;
    try {
      JSON.parse(m[1]);
    } catch (e) {
      err(`${name} : JSON-LD invalide (${e.message})`);
    }
  }

  // liens
  for (const m of html.matchAll(/<a\s[^>]*href="([^"]+)"[^>]*>/g)) {
    const tag = m[0];
    const href = m[1];
    if (/amazon\.fr/.test(href)) {
      amazonLinks++;
      if (!href.includes(`tag=${TAG}`)) err(`${name} : lien Amazon sans tag ${TAG} : ${href}`);
      if (!/rel="[^"]*sponsored[^"]*"/.test(tag)) err(`${name} : lien Amazon sans rel=sponsored : ${href}`);
    } else if (href.startsWith('/') && !href.startsWith('//')) {
      if (!exists(href)) err(`${name} : lien interne cassé → ${href}`);
    }
  }

  // ancres internes
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of html.matchAll(/<a\s[^>]*href="#([^"]+)"/g)) {
    if (!ids.has(m[1])) warns.push(`${name} : ancre #${m[1]} sans cible`);
  }

  // mention d'affiliation sur les pages avec liens Amazon
  if (/amazon\.fr/.test(html) && !/Partenaire Amazon/.test(html)) err(`${name} : mention Partenaire Amazon absente`);
}

// fichiers attendus
for (const f of ['robots.txt', 'sitemap-index.xml', 'sitemap-0.xml', 'favicon.svg', '_headers', '404.html', 'index.html', 'search-index.json']) {
  if (!fs.existsSync(path.join(DIST, f))) err(`fichier manquant dans dist : ${f}`);
}
if (fs.existsSync(path.join(DIST, 'robots.txt'))) {
  const r = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
  if (!/Sitemap:/i.test(r)) err('robots.txt sans directive Sitemap');
}

// pages obligatoires
const required = [
  'categories/pantalons-jeans', 'categories/robes', 'categories/leggings-confortables', 'categories/hauts-t-shirts',
  'categories/soutiens-gorge', 'categories/allaitement', 'categories/pyjamas-nuit', 'categories/manteaux-hiver',
  'categories/maillots-de-bain', 'categories/sous-vetements', 'categories/grande-taille', 'categories/tenues-par-saison',
  'categories/apres-accouchement', 'a-propos', 'contact', 'mentions-legales', 'politique-de-confidentialite',
  'politique-de-cookies', 'conditions-utilisation', 'transparence-affiliation', 'recherche',
];
for (const r of required) if (!exists('/' + r + '/')) err(`page obligatoire absente : /${r}/`);

const count = (dir) => (fs.existsSync(path.join(DIST, dir)) ? fs.readdirSync(path.join(DIST, dir), { withFileTypes: true }).filter((d) => d.isDirectory()).length : 0);
const nArticles = count('articles');
const nGuides = count('guides');
const nCats = count('categories');
if (nArticles < 15) err(`articles : ${nArticles} < 15`);
if (nGuides < 8) err(`guides : ${nGuides} < 8`);
if (nCats < 13) err(`catégories : ${nCats} < 13`);

// sitemap
const sm = path.join(DIST, 'sitemap-0.xml');
if (fs.existsSync(sm)) {
  const x = fs.readFileSync(sm, 'utf8');
  if (/\/recherche\//.test(x)) err('sitemap contient /recherche/');
  if (/\/404/.test(x)) err('sitemap contient /404');
}

console.log(`Pages HTML : ${htmlFiles.length}`);
console.log(`Articles : ${nArticles} | Guides : ${nGuides} | Catégories : ${nCats}`);
console.log(`Liens Amazon vérifiés : ${amazonLinks} | blocs JSON-LD : ${jsonld}`);
for (const w of warns.slice(0, 20)) console.log('  ⚠', w);
if (errors.length) {
  console.error(`\n${errors.length} erreur(s) :`);
  for (const e of errors.slice(0, 80)) console.error('  ✗', e);
  process.exit(1);
}
console.log('\n✓ Contrôle qualité : aucune erreur');
