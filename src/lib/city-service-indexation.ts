/**
 * Indexation policy for `/{city}/{service}` pages: ONE list of the hubs and offices whose service pages may
 * be indexed. Every other city's service pages, in Illinois and in Ohio, are live, self-canonical,
 * `noindex, follow` and in no sitemap.
 *
 * ─── The policy ────────────────────────────────────────────────────────────
 *   service pages of a hub or office in the list → index, and in the sitemap
 *   service pages of any other city              → noindex, follow, and NOT in the sitemap
 *   city pages (`/{city}`)                       → not decided here (src/lib/city-pruning/noindex.ts)
 *
 * ─── How it got here ───────────────────────────────────────────────────────
 *   2026-09-01  Columbus Integration Brief 02: Ohio only, an allowlist with `columbus`. Illinois untouched.
 *   2026-11     Brief 230, City Pruning Phase 1 pilot: 24 Illinois towns noindexed.
 *   2026-12-22  T-037 (Antonio): the pilot's treatment for the whole site. 205 more Illinois towns and
 *               neighborhoods x 44 services = 9,020 pages. Illinois is now an allowlist too.
 *
 * The pages stay LIVE on purpose: Google Ads uses them as landing pages. Do not turn them into redirects,
 * and never block them in robots.txt (Google has to fetch a page to read its noindex).
 *
 * ─── Moving a hub to its `-il` URL (Phase 3), or adding a hub ──────────────
 * A slug that is NOT in the list is noindex, so a hub that moves to a new slug would silently lose the
 * indexing of its 33 service pages. In the same change that moves it, replace the old slug with the new one
 * here (`naperville` → `naperville-il`). `scripts/validate-sitemap.ts` runs before every build and FAILS it:
 *   • when a hub or office that serves its own service pages is missing from the list. It knows them from
 *     `CITY_PAGE_BATCHES`, `PILOT_HUBS`, the registry's `hasOffice`, and `chicago` (no office of its own);
 *   • when the list has a slug that is already the source of a 301, is not registered, or serves no
 *     service pages.
 * Nothing else has to be edited: the page's robots meta and the sitemap both read `isCityServiceIndexable`.
 */
import type { Metadata } from 'next';

/** The hubs and offices whose `/{slug}/{service}` pages are indexable. */
export const CITY_SERVICE_INDEXED_CITIES: readonly string[] = [
  'algonquin',
  'arlington-heights',
  'chicago',
  'chicago-lincoln-park',
  'chicago-ravenswood',
  'columbus',
  'elgin',
  'elmhurst',
  'evanston',
  'geneva',
  'hanover-park',
  'highland-park',
  'hinsdale',
  'joliet',
  'mchenry',
  'mokena-il',
  'naperville',
  'northbrook',
  'skokie-il',
  'tinley-park-il',
];

const INDEXED: ReadonlySet<string> = new Set(CITY_SERVICE_INDEXED_CITIES);

/** Is this city's `/{city}/{service}` layer allowed in the index and the sitemap? */
export function isCityServiceIndexable(citySlug: string): boolean {
  return INDEXED.has(citySlug);
}

/**
 * The `robots` value for a city-service page's metadata.
 *
 * `undefined` for an indexable city, so its metadata carries no robots directive at all. `noindex, follow`
 * (never `nofollow`) for the rest: the page links to its city page and the service pages, and there is no
 * reason to strand that equity.
 */
export function cityServiceRobots(citySlug: string): Metadata['robots'] | undefined {
  return isCityServiceIndexable(citySlug) ? undefined : { index: false, follow: true };
}
