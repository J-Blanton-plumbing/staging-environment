/**
 * T-036 — the general service pages launch: the ONE list of what moved.
 *
 * About 40 services fold into the general service pages. Everything that needs the final URL of an old
 * page reads it from here: the redirect map (`lookup.ts` passes every target through `serviceFinal()`,
 * the way `pruneFinal()` works for the city pilot, so a legacy rule that pointed at a retired page lands
 * on the final page in ONE hop), the services menu, the sitemap and the build validator.
 *
 * Imports nothing, so the taxonomy and the redirect modules can both use it.
 */

/** The 15 retired pages → their final page. They 301 and leave the sitemap. */
export const RETIRED_SERVICE_PAGES: Readonly<Record<string, string>> = Object.freeze({
  '/services/drain': '/drain-cleaning',
  '/drain-cleaning-services-in-chicago': '/drain-cleaning',
  '/clogged-drains-in-chicago': '/drain-cleaning',
  '/kitchen-sink-drain': '/drain-cleaning',
  '/services/water-quality': '/water-filtration-systems',
  '/gas-lines': '/gas-line-repair',
  '/basement-flooding': '/overhead-sewer-systems',
  '/sewer-maintenance': '/sewer-rodding',
  '/bathroom-plumbing-chicago': '/services/plumbing',
  '/kitchen-plumbing': '/services/plumbing',
  '/laundry-room-plumbing': '/services/plumbing',
  '/commercial-drain-service': '/services/commercial',
  '/commercial-jetting': '/services/commercial',
  '/restaurant-plumbing-services': '/services/commercial',
  '/restaurant-drain-clearing': '/services/commercial',
});

/** Old URLs that already redirected and now have a better final page. */
export const RETARGETED_SERVICE_REDIRECTS: Readonly<Record<string, string>> = Object.freeze({
  '/drain': '/drain-cleaning', // also next.config.mjs, which runs first
  '/clogged-drains': '/drain-cleaning',
  '/water-quality': '/water-filtration-systems', // also next.config.mjs
  '/gas-fireplace': '/gas-line-repair',
  '/gas-line-installation': '/gas-line-repair',
  '/gas-lines-chicago': '/gas-line-repair', // also next.config.mjs
  '/ejector-pump': '/sump-pumps',
  '/burst-pipe-repair': '/emergency-plumbing',
  '/catch-basin-2': '/catch-basin',
  '/basement-waterproofing': '/overhead-sewer-systems',
  '/bathroom-plumbing': '/services/plumbing',
  '/baths': '/services/plumbing',
  '/toilet-installation-repair': '/services/plumbing',
  '/shower-repair': '/services/plumbing',
});

/** The five new top-level pages. Three of them were redirect sources until T-036: never one again. */
export const NEW_SERVICE_PAGES = ['leak-repairs', 'drain-cleaning', 'sump-pumps', 'catch-basin', 'gas-line-repair'] as const;

/** Every top-level page T-036 renders from code (src/components/service-pages-v3), `/services/*` aside. */
export const CODE_SERVICE_PAGES: readonly string[] = [
  ...NEW_SERVICE_PAGES,
  'water-filtration-systems',
  'sewer-rodding',
  'hydro-jetting',
  'overhead-sewer-systems',
];

const NEW_PATHS: ReadonlySet<string> = new Set(NEW_SERVICE_PAGES.map((s) => `/${s}`));

/** True when `path` is now a real page, so an older rule must not redirect it. */
export const isNewServicePage = (path: string): boolean => NEW_PATHS.has(path);

/** The final page of `path`: a retired page's destination, else `path` itself. */
export function serviceFinal(path: string): string {
  return RETIRED_SERVICE_PAGES[path] ?? path;
}

/**
 * Stored CMS content → the same content with every link to a retired page pointing at its final page (a bare
 * `/gas-lines` value or an `href="/gas-lines"` inside HTML). The Sewer and Water Heater pages keep such links
 * in their rows; resolving them at render needs no database write.
 */
export function withFinalServiceLinks<T>(value: T): T {
  if (typeof value === 'string') {
    if (RETIRED_SERVICE_PAGES[value]) return RETIRED_SERVICE_PAGES[value] as unknown as T;
    if (!value.includes('href="/')) return value;
    return value.replace(/href="(\/[a-z0-9/-]+)"/g, (_, path: string) => `href="${serviceFinal(path)}"`) as unknown as T;
  }
  if (Array.isArray(value)) return value.map((v) => withFinalServiceLinks(v)) as unknown as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withFinalServiceLinks(v)])) as unknown as T;
  }
  return value;
}
