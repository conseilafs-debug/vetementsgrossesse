import { SITE } from '../config';

/**
 * Lien de recherche Amazon.fr avec l'identifiant de suivi Partenaires.
 * Format : https://www.amazon.fr/s?k=mot+cle&tag=amalys-21
 * Aucun produit précis, prix ou avis n'est référencé : ce sont des recherches ciblées.
 */
export function amazonSearchUrl(query: string): string {
  const k = encodeURIComponent(query.trim()).replace(/%20/g, '+');
  return `https://www.amazon.fr/s?k=${k}&tag=${SITE.amazonTag}`;
}
