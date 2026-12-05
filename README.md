# Douce Attente — site statique Astro sur les vêtements de grossesse

Site 100 % statique (Astro 5), sans base de données ni serveur Node en production. Prévu pour GitHub + Cloudflare Pages.

## Commandes

```bash
npm install
npm run dev       # serveur local http://localhost:4321
npm run build     # génère dist/
npm run preview   # prévisualise dist/
npm run qc        # contrôle qualité sur dist/ (après build)
```

## Contenu

- `src/content/articles/` : 15 articles pratiques
- `src/content/guides/` : 8 guides d’achat
- `src/content/categories/` : 13 catégories
- `src/pages/` : accueil, listings, recherche, 404 et 7 pages institutionnelles/légales
- `src/assets/illustrations/` : illustrations SVG originales

## À configurer (`src/config.ts`)

| Réglage | Rôle |
|---|---|
| `brand` | Nom provisoire « Douce Attente » : à remplacer par le nom définitif |
| `legalName` | Marqueur « Nom du site à renseigner » affiché dans les mentions légales |
| `ga4Id` | ID GA4 (`G-XXXX`) : vide = aucun script ; renseigné = chargé après consentement |
| `gscVerification` | Jeton de vérification Google Search Console (balise meta) |
| `faqSchema` | `false` par défaut (FAQPage JSON-LD désactivé) |

Variable d’environnement `SITE_URL` (Cloudflare Pages) : URL publique, utilisée pour canonical, Open Graph, sitemap et robots.txt.

## Affiliation

Liens `https://www.amazon.fr/s?k=mot-cle&tag=amalys-21`, générés par `src/lib/amazon.ts`, avec `rel="sponsored nofollow noopener"`. Aucun prix, avis ni note n’est affiché.

## Déploiement Cloudflare Pages

- Framework preset : Astro
- Build command : `npm run build`
- Build output directory : `dist`
- Root directory : `/`
- Production branch : `main`
- Node : 22 (fichier `.node-version`)
- Variable : `SITE_URL=https://vetementsgrossesse.pages.dev`
