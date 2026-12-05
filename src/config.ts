/**
 * Configuration centrale du site.
 * Tout ce qui est à personnaliser (nom, identifiants) se trouve ici.
 */
export const SITE = {
  /** Nom provisoire affiché dans l'en-tête, le pied de page et les balises. À remplacer lors du choix du nom définitif. */
  brand: 'Douce Attente',

  /** EMPLACEMENT À REMPLACER : texte exact demandé pour les mentions légales tant que le nom définitif n'est pas choisi. */
  legalName: 'Nom du site à renseigner',

  tagline: 'Confort, style et douceur pour accompagner chaque étape de votre maternité.',
  description:
    'Guides pratiques, conseils et guides d’achat pour bien s’habiller pendant la grossesse, l’allaitement et l’après-accouchement.',
  lang: 'fr-FR',

  /** Identifiant de suivi Partenaires Amazon.fr */
  amazonTag: 'amalys-21',

  /** Coordonnées d'édition (mentions légales) */
  publisher: {
    name: 'Tiffany Lesieur EI',
    tradeName: 'Athéna Office',
    email: 'contact@athena-office.fr',
    publicationDirector: 'Philippe Lesieur',
  },

  /**
   * Google Analytics 4 : laisser vide tant que non utilisé (aucun script n'est alors chargé).
   * Si renseigné (ex. "G-XXXXXXXXXX"), un bandeau de consentement s'affiche et GA4
   * ne se charge qu'après acceptation explicite.
   */
  ga4Id: '',

  /** Jeton de vérification Google Search Console (balise meta) — optionnel. */
  gscVerification: '8Eum5sM8CKG_pU2vkQdgZWC1FIMhZrVIEEI3VE8otf8',

  /**
   * FAQPage JSON-LD : désactivé par défaut. Google réserve l'affichage enrichi des FAQ
   * à des sites institutionnels / de santé reconnus ; ce site n'y est pas éligible.
   * Les FAQ restent affichées en HTML pour les lectrices.
   */
  faqSchema: false,
} as const;

export const NAV = [
  { href: '/articles/', label: 'Articles' },
  { href: '/guides/', label: 'Guides d’achat' },
  { href: '/categories/', label: 'Catégories' },
  { href: '/a-propos/', label: 'À propos' },
];
