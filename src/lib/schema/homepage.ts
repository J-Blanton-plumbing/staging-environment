/**
 * Brief 218 (Track B) — the homepage's own JSON-LD: ONE `@graph` of `Organization` + `WebSite` +
 * `WebPage`, from Marketing's SEO package (`Homepage_Schema.json`, locked 2026-10-26). Pure; the page
 * renders it and `scripts/validate-jsonld.ts` checks it at prebuild.
 *
 * The Organization is the Brief 188 one: it STARTS from `organizationNode()` (same `ORG_ID`, name,
 * url and Primary Logo the 800+ articles embed as `publisher`), so one `@id` never carries two logos
 * (Marketing decision 1). The package's `logo-text.webp` / `#logo` object is deliberately dropped and
 * `image` is the Primary Logo URL. The shared logo object gets no `@id` — article output stays
 * byte-identical. Every other Organization property, plus WebSite, is the package's, verbatim.
 *
 * `department` is NOT typed here: it is the `@id` of every office whose City Hub renders an office
 * node (`hubPlumberJsonLd`), in Global Settings order — see `src/lib/cms/home-departments.ts`. An
 * office that gets a hub joins automatically (the dev notes' rule). `HOME_PACKAGE_DEPARTMENT_IDS` is
 * the package's list, kept only so the build and the live check can assert the two agree.
 *
 * No `review`, `Product` or `FAQPage` in this graph (Brief 218 hard rule). Brief 221 (Track C2, Marketing
 * 2026-10-28) overrides the "no aggregateRating" part for the Organization ONLY: the company's synced
 * Google numbers are appended last, and only when the homepage visibly shows exactly them. The
 * Elfsight widget injects its own `Product` in the browser; that is Marketing decision 2, not ours.
 */
import type { AggregateRatingNode } from '@/lib/schema/aggregate-rating';
import { organizationNode, ORG_ID, ORG_LOGO_URL } from '@/lib/schema/organization-ref';

const SITE = 'https://jblantonplumbing.com';

/** The package's 19 office `@id`s, in its order (= Global Settings office order on 2026-10-26). */
export const HOME_PACKAGE_DEPARTMENT_IDS: readonly string[] = [
  'northbrook', 'algonquin', 'geneva', 'arlington-heights', 'chicago-lincoln-park', 'chicago-ravenswood', 'elgin',
  // Brief 229: the 3 City Pruning pilot hubs' office nodes moved with their pages (/skokie-il#office …).
  'elmhurst', 'evanston', 'hinsdale', 'mchenry', 'naperville', 'skokie-il', 'joliet', 'tinley-park-il', 'mokena-il',
  'columbus', 'hanover-park', 'highland-park',
].map((slug) => `${SITE}/${slug}#office`);

/** The package's corporate phone and address (Northbrook, corporate); the address as on its Google profile since 2026-11-03. */
export const HOME_ORG_TELEPHONE = '+1-773-724-9272';
export const HOME_ORG_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: '1945 Techny Rd #11',
  addressLocality: 'Northbrook',
  addressRegion: 'IL',
  postalCode: '60062',
  addressCountry: 'US',
} as const;

const OFFER_CATALOG = [
  ['Emergency Plumbing', '/emergency-plumbing'],
  ['Plumbing Services', '/services/plumbing'],
  ['Sewer Services', '/services/sewer'],
  ['Drain Services', '/drain-cleaning'],
  ['Water Heater Services', '/services/water-heater'],
  ['Water Quality Services', '/water-filtration-systems'],
  ['Commercial Plumbing', '/services/commercial'],
] as const;

export interface HomepageJsonLdInput {
  /** The rendered `<title>` (brand included) — the same string the head carries. */
  pageName: string;
  /** The rendered meta description. */
  pageDescription: string;
  /** Office node `@id`s for `department`, in order. */
  departmentIds: readonly string[];
  /** Brief 221 (C2): the company rating, when the page shows it (Homepage 2026). Absent = no property. */
  aggregateRating?: AggregateRatingNode | null;
}

export function homepageJsonLd({ pageName, pageDescription, departmentIds, aggregateRating = null }: HomepageJsonLdInput) {
  const org = organizationNode();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': org['@type'],
        '@id': org['@id'],
        name: org.name,
        alternateName: ['J. Blanton Plumbing, Sewer & Drain', 'JBP'],
        url: org.url,
        logo: org.logo,
        image: ORG_LOGO_URL,
        slogan: 'Make a Good Call',
        foundingDate: '1993',
        telephone: HOME_ORG_TELEPHONE,
        address: { ...HOME_ORG_ADDRESS },
        areaServed: [
          {
            '@type': 'AdministrativeArea',
            name: 'Chicagoland',
            url: `${SITE}/locations/illinois`,
            containedInPlace: { '@type': 'State', name: 'Illinois' },
          },
          {
            '@type': 'AdministrativeArea',
            name: 'Central Ohio',
            url: `${SITE}/locations/ohio`,
            containedInPlace: { '@type': 'State', name: 'Ohio' },
          },
        ],
        sameAs: [
          'https://www.facebook.com/J.BlantonPlumbing',
          'https://www.instagram.com/j.blantonplumbing/',
          'https://www.linkedin.com/company/j-blanton-plumbing/',
          'https://x.com/JBPchicago',
          'https://www.tiktok.com/@goodcalljbp',
          'https://www.bbb.org/us/il/morton-grove/profile/plumber/j-blanton-plumbing-0654-88664305',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Plumbing Services',
          itemListElement: OFFER_CATALOG.map(([name, path]) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name, url: `${SITE}${path}` },
          })),
        },
        department: departmentIds.map((id) => ({ '@id': id })),
        ...(aggregateRating ? { aggregateRating } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: `${SITE}/`,
        name: 'J. Blanton Plumbing',
        alternateName: 'J. Blanton Plumbing, Sewer & Drain',
        publisher: { '@id': ORG_ID },
        inLanguage: 'en-US',
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE}/#webpage`,
        url: `${SITE}/`,
        name: pageName,
        description: pageDescription,
        isPartOf: { '@id': `${SITE}/#website` },
        about: { '@id': ORG_ID },
        inLanguage: 'en-US',
      },
    ],
  };
}
