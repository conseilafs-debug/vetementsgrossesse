import { SITE } from '../config';

export type Crumb = { name: string; href?: string };

export function origin(site: URL | undefined): string {
  return (site ? site.href : 'https://example.com/').replace(/\/$/, '');
}

export function organizationNode(base: string) {
  return {
    '@type': 'Organization',
    '@id': `${base}/#organization`,
    name: SITE.brand,
    legalName: `${SITE.publisher.name} (${SITE.publisher.tradeName})`,
    url: `${base}/`,
    email: SITE.publisher.email,
  };
}

export function websiteNode(base: string) {
  return {
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    url: `${base}/`,
    name: SITE.brand,
    description: SITE.description,
    inLanguage: SITE.lang,
    publisher: { '@id': `${base}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${base}/recherche/?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbNode(base: string, crumbs: Crumb[], currentUrl: string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.href ? `${base}${c.href}` : currentUrl,
    })),
  };
}

export function articleNode(opts: {
  base: string;
  url: string;
  type: 'BlogPosting' | 'Article';
  title: string;
  description: string;
  published: Date;
  modified?: Date;
}) {
  return {
    '@type': opts.type,
    '@id': `${opts.url}#article`,
    headline: opts.title,
    description: opts.description,
    inLanguage: SITE.lang,
    mainEntityOfPage: opts.url,
    datePublished: opts.published.toISOString(),
    dateModified: (opts.modified ?? opts.published).toISOString(),
    // Auteur : la rédaction (Organization). Aucune personne fictive n'est déclarée.
    author: { '@id': `${opts.base}/#organization` },
    publisher: { '@id': `${opts.base}/#organization` },
    isPartOf: { '@id': `${opts.base}/#website` },
  };
}

export function faqNode(faq: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
