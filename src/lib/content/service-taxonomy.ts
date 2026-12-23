/**
 * Shared service taxonomy for the city-service silo (Brief 64).
 *
 * After Brief 64, `city_service_pages.parent_slug` stores the SERVICE HUB slug
 * (the top-level `/{hub}` page), not a broad category. The CATEGORY is now a
 * DERIVED value, resolved from the service/hub slug via `SERVICE_TO_CATEGORY`
 * (which mirrors the hand-curated `sub_service_pages` taxonomy) with a keyword
 * fallback. Because the admin `/admin/cities` view is a client component it can't
 * query the DB, so this static map — kept in sync with `sub_service_pages` — is
 * the client-side source of truth for categorization and breadcrumb silos.
 *
 * Single source of truth for:
 *   - service/hub slug → category            (deriveCategory)
 *   - category key → display label           (CATEGORY_LABELS)
 *   - a city-service service_slug → its live hub slug (CITY_SLUG_TO_HUB_ALIAS)
 *   - which hub / category routes are live    (isLiveBreadcrumbRoute)
 *   - human display name for a service/hub slug (serviceDisplayName)
 *   - breadcrumb trail builders               (cityServiceCrumbs / subServiceCrumbs)
 */
import { NEW_SERVICE_PAGES, RETARGETED_SERVICE_REDIRECTS, RETIRED_SERVICE_PAGES, serviceFinal } from '@/lib/redirects/general-services';


export const CATEGORY_DEFS: Array<{ key: string; label: string }> = [
  { key: 'plumbing', label: 'Plumbing' },
  { key: 'sewer', label: 'Sewer' },
  { key: 'drain', label: 'Drain' },
  { key: 'water-heater', label: 'Water Heater' },
  { key: 'water-quality', label: 'Water Quality' },
  { key: 'commercial', label: 'Commercial' },
];

export const CATEGORY_KEYS = CATEGORY_DEFS.map((c) => c.key);

export const CATEGORY_LABELS: Record<string, string> = Object.fromEntries(
  CATEGORY_DEFS.map((c) => [c.key, c.label])
);

/**
 * service/hub slug → category. Mirrors the hand-curated `sub_service_pages`
 * taxonomy plus the location-suffixed hub variants. `emergency-plumbing` maps to
 * `plumbing` (Brief 64 decision — the breadcrumb target is Home › Plumbing ›
 * Emergency Plumbing). In `/admin/cities` the emergency row is still special-cased
 * as a direct link (keyed off `service_slug`), so this entry only affects the
 * derived category used by the breadcrumb silo.
 */
export const SERVICE_TO_CATEGORY: Record<string, string> = {
  // Plumbing
  'bathroom-plumbing': 'plumbing',
  'bathroom-plumbing-chicago': 'plumbing',
  'kitchen-plumbing': 'plumbing',
  'kitchen-faucet-repair-and-installation': 'plumbing',
  'faucet-installation-repair': 'plumbing',
  'toilet-installation-repair': 'plumbing',
  'shower-repair': 'plumbing',
  'garbage-disposal-installation-repair': 'plumbing',
  'burst-pipe-repair': 'plumbing',
  'leak-repairs': 'plumbing',
  'plumbing-fixture-installations': 'plumbing',
  'plumbing-maintenance': 'plumbing',
  'plumbing-services': 'plumbing',
  'laundry-room-plumbing': 'plumbing',
  'emergency-plumbing': 'plumbing',
  'gas-lines': 'plumbing',
  'gas-line-installation': 'plumbing',
  'gas-line-repair': 'plumbing',
  'gas-line-leak-detection': 'plumbing',
  'gas-fireplace': 'plumbing',
  // Sewer
  'sewer-rodding': 'sewer',
  'sewer-repair': 'sewer',
  'sewer-maintenance': 'sewer',
  'sewer-drain-clearing': 'sewer',
  'sewage-line-backup-services': 'sewer',
  'overhead-sewer-systems': 'sewer',
  'trenchless-sewer-repair': 'sewer',
  'video-camera-sewer-inspections': 'sewer',
  'hydro-jetting': 'sewer',
  'home-repipe': 'sewer',
  'basement-waterproofing': 'sewer',
  'flood-control-maintenance': 'sewer',
  'ejector-pump': 'sewer',
  'sump-pumps': 'sewer',
  // Drain
  'basement-flooding': 'drain',
  'drain-cleaning': 'drain',
  'drain-cleaning-services-in-chicago': 'drain',
  'clogged-drains': 'drain',
  'clogged-drains-in-chicago': 'drain',
  'drain-camera-inspection': 'drain',
  'kitchen-sink-drain': 'drain',
  'catch-basin': 'drain',
  // Water Heater
  'water-heater-installation': 'water-heater',
  'water-heater-repair': 'water-heater',
  'water-heater-maintenance': 'water-heater',
  'tankless-water-heater': 'water-heater',
  'residential-water-heater': 'water-heater',
  'commercial-water-heater': 'water-heater',
  'restaurant-water-heater': 'commercial',
  // Water Quality
  'water-filtration-systems': 'water-quality',
  'water-testing': 'water-quality',
  // Commercial
  'commercial-drain-service': 'commercial',
  'commercial-jetting': 'commercial',
  'restaurant-drain-clearing': 'commercial',
  'restaurant-plumbing-services': 'commercial',
};

/**
 * Keyword fallback for any service slug not in the explicit map above. Order
 * matters — first match wins. Returns null if nothing matches → Uncategorized.
 */
export function inferCategoryByKeyword(slug: string): string | null {
  if (/water-heater|tankless/.test(slug)) return 'water-heater';
  if (/filtration|water-testing|water-quality/.test(slug)) return 'water-quality';
  if (/commercial|restaurant/.test(slug)) return 'commercial';
  if (/sewer|sewage|overhead|hydro-jetting|ejector|sump|flood|basement|repipe/.test(slug)) return 'sewer';
  if (/drain|catch-basin/.test(slug)) return 'drain';
  if (/plumb|gas|faucet|toilet|shower|pipe|leak|fixture|garbage-disposal|sink|laundry/.test(slug)) return 'plumbing';
  return null;
}

/** Resolve a service/hub slug to a category key (or null = Uncategorized). */
export function deriveCategory(slug: string): string | null {
  return SERVICE_TO_CATEGORY[slug] ?? inferCategoryByKeyword(slug);
}

/**
 * A service_slug whose top-level hub page lives at a DIFFERENT slug (there is no
 * bare `/{service_slug}` hub route). Two kinds of entry:
 *
 *  1. Location-suffixed hubs — the original three. Mirrors
 *     `CITY_SLUG_TO_SUB_SLUG_ALIAS` in scripts/copy-sub-service-parents-to-city.ts
 *     and the Track-A migration.
 *  2. Brief 138 follow-up (approved by marketing lead 2026-08-05) — the four gas
 *     services fold into the single `/gas-lines` hub, which covers installation,
 *     repair, leak detection and inspection in one page. Without these they fell
 *     through to rule (c) and landed on `/services/plumbing`, and their breadcrumb
 *     hub crumb pointed at a dead `/gas-line-*` route (rendered as plain text).
 *     Both now resolve to `/gas-lines`.
 *
 * ⚠️ This map feeds `hubSlugFor()`, which is used by BOTH `globalServiceHref()`
 * (the services menu) and `cityServiceCrumbs()` (breadcrumbs on every
 * `/{city}/{service}` page) — an entry here changes both surfaces.
 */
export const CITY_SLUG_TO_HUB_ALIAS: Record<string, string> = {
  'bathroom-plumbing': 'bathroom-plumbing-chicago',
  'clogged-drains': 'clogged-drains-in-chicago',
  'drain-cleaning': 'drain-cleaning-services-in-chicago',
  'gas-line-installation': 'gas-lines',
  'gas-line-repair': 'gas-lines',
  'gas-line-leak-detection': 'gas-lines',
  'gas-fireplace': 'gas-lines',
};

/** The hub slug (top-level `/{hub}` page) for a city-service service_slug. */
export function hubSlugFor(serviceSlug: string): string {
  return CITY_SLUG_TO_HUB_ALIAS[serviceSlug] ?? serviceSlug;
}

/**
 * Top-level sub-service routes — each is an explicit static route directory in
 * src/app/ (a top-level [service] dynamic segment would collide with [city],
 * see CLAUDE.md). A slug listed here 200s only when its `sub_service_pages` row
 * is published (SubServicePageView 404s otherwise), except for the
 * static-fallback trio (sewer-rodding / hydro-jetting / gas-lines) which render
 * from `src/lib/content/services/*` regardless of DB status.
 *
 * If you add a new top-level sub-service route directory, add its slug HERE —
 * this is the one list. Brief 138 moved it out of `sitemap.ts` (which now
 * imports it) so the sitemap, the breadcrumb live-route check and the global
 * services-menu resolver can never drift apart.
 *
 * Brief 200: the nine sewer routes (`SEWER_V2_SERVICE_SLUGS` in
 * src/lib/content/sewer-v2/routes.ts) render from code, not from
 * `sub_service_pages` — they 200 with or without a row. Five of them are new
 * here (overhead-sewer-systems, sewer-camera-inspection, sewer-line-installation,
 * sewer-line-replacement, trenchless-sewer-repair), which by design turns the
 * services menu's Overhead / Trenchless items into links to their own pages and
 * the matching `/{city}/{service}` breadcrumb hub crumb into a link.
 *
 * Brief 204: they read their `sub_service_pages` rows again (code module as fallback when there is
 * no row; an unpublished row 404s), so the sitemap lists them by the published-row rule like every
 * other slug here. The deploy seed gives all nine a published row before the build swap.
 *
 * Brief 222: the Water Heater Cluster v1 adds water-heater-repair / -installation / -maintenance
 * (new routes, same render gate as the sewer pages; the deploy seed gives them a published row) and
 * retires residential-water-heater and restaurant-water-heater: both now 301 (to the hub and to
 * /commercial-water-heater), so the services menu falls back to the category hub for them and the
 * sitemap no longer lists them. `/{city}/residential-water-heater` city pages are unaffected.
 *
 * T-036: the 13 retired top-level service pages left this list and the 5 new general pages joined it
 * (src/lib/redirects/general-services.ts has the map). The new ones render from code, like
 * CODE_SERVICE_PAGES says.
 */
export const SUB_SERVICE_ROUTES = [
  'catch-basin',
  'commercial-water-heater',
  'drain-cleaning',
  'gas-line-repair',
  'home-repipe',
  'hydro-jetting',
  'leak-repairs',
  'overhead-sewer-systems',
  'sewer-camera-inspection',
  'sewer-line-installation',
  'sewer-line-replacement',
  'sewer-repair',
  'sewer-rodding',
  'sump-pumps',
  'tankless-water-heater',
  'trenchless-sewer-repair',
  'water-filtration-systems',
  'water-heater-installation',
  'water-heater-maintenance',
  'water-heater-repair',
] as const;

const SUB_SERVICE_ROUTE_SET: ReadonlySet<string> = new Set<string>(SUB_SERVICE_ROUTES);

/** True if `/{slug}` is a real top-level sub-service route in the build. */
export function hasSubServiceRoute(slug: string): boolean {
  return SUB_SERVICE_ROUTE_SET.has(slug);
}

/**
 * Hub/service routes confirmed live in the build (CLAUDE.md + Brief 64 addendum
 * 2026-07-02). Ancestor breadcrumb crumbs pointing at a NON-live route render as
 * plain text (still emitted in the JSON-LD with the intended canonical URL); once
 * the page ships, adding its slug here flips the crumb to a real link.
 *
 * Brief 138: derived from SUB_SERVICE_ROUTES (identical membership to the old
 * hand-kept literal) plus `emergency-plumbing`, which is its own top-level
 * template rather than a `sub_service_pages` row (Brief 76).
 */
export const LIVE_HUB_SLUGS = new Set<string>([
  // T-036: the breadcrumbs of the ~14,000 /{city}/{service} pages stay exactly as they were (Antonio: city
  // pages don't change in this launch), so this set keeps the retired hubs and leaves the new pages out.
  ...SUB_SERVICE_ROUTES.filter((s) => !(NEW_SERVICE_PAGES as readonly string[]).includes(s)),
  ...Object.keys(RETIRED_SERVICE_PAGES).filter((p) => !p.startsWith('/services/')).map((p) => p.slice(1)),
  'emergency-plumbing',
]);

/** Category hub pages that are live: `/services/{category}` (all 6 per addendum). */
export const LIVE_CATEGORY_SLUGS = new Set<string>(CATEGORY_KEYS);

/**
 * Brief 153 (Track C) — the legacy TOP-LEVEL category slugs and the page each
 * one resolves to today.
 *
 * These seven bare slugs are already 301'd by `next.config.mjs`
 * (`/plumbing` → `/services/plumbing`, … `/emergency` → `/emergency-plumbing`).
 * This map exists because the same seven also appear as the SECOND segment of
 * ~71 URLs Google still holds — `/keeneyville/drain`, `/mchenry/sewer`,
 * `/inverness/plumbing` — which hard-404 because `[city]/[service]` only
 * renders real sub-service slugs. `CITY_CATEGORY_REDIRECTS` in
 * `src/lib/redirects/alias-redirects.ts` derives a city-scoped 301 for every
 * combination from this map, so the two shapes can never disagree, and
 * `scripts/validate-sitemap.ts` asserts next.config's top-level rules still
 * match it entry for entry.
 *
 * `emergency` is the odd one out and the reason this is a map rather than a
 * list: it is NOT in `CATEGORY_KEYS` (there is no `/services/emergency`) — the
 * emergency page is its own top-level template (Brief 76).
 */
export const LEGACY_CATEGORY_TARGETS: Readonly<Record<string, string>> = Object.freeze({
  ...Object.fromEntries(CATEGORY_KEYS.map((k) => [k, serviceFinal(`/services/${k}`)])),
  emergency: '/emergency-plumbing',
});

/**
 * Brief 138 — resolve a services-menu item to a GLOBAL (non-city-scoped) href.
 *
 * The static OUR SERVICES menu is a marketing list of ~40 service slugs; only
 * ~22 of them have a top-level page of their own. On a city page every item is
 * legitimately `/{city}/{service}` (the `[city]/[service]` route renders them
 * all), but on a non-city page that shape has nothing behind it — which is the
 * 404 bug this brief fixes. Resolution order:
 *
 *   (a) the service (or its location-suffixed hub alias, e.g.
 *       `clogged-drains` → `clogged-drains-in-chicago`) has its own top-level
 *       route          → `/{hub}`
 *   (b) `emergency-plumbing` is its own template, not a `/services/*` category
 *       and not a sub-service row (Brief 76) → `/emergency-plumbing`
 *   (c) otherwise the parent category page → `/services/{category}`, derived
 *       from the taxonomy (marketing-lead decision 2026-08-05: fall back to the
 *       parent category, do not unlink or hide the item)
 *
 * Returns `null` when the slug has no derivable category at all. Callers MUST
 * render such an item unlinked — never guess a URL (brief Track B item 5).
 */
export function globalServiceHref(serviceSlug: string): string | null {
  if (serviceSlug === 'emergency-plumbing') return '/emergency-plumbing';

  // T-036: the general page a service moved to wins; a retired hub or category resolves to its final page.
  if (SUB_SERVICE_ROUTE_SET.has(serviceSlug)) return `/${serviceSlug}`;
  const moved = RETARGETED_SERVICE_REDIRECTS[`/${serviceSlug}`];
  if (moved) return moved;

  const hub = hubSlugFor(serviceSlug);
  const hubFinal = serviceFinal(`/${hub}`);
  if (SUB_SERVICE_ROUTE_SET.has(hub) || hubFinal !== `/${hub}`) return hubFinal;

  const category = deriveCategory(serviceSlug);
  if (category && LIVE_CATEGORY_SLUGS.has(category)) return serviceFinal(`/services/${category}`);

  return null;
}

/**
 * Non-service routes that are also valid breadcrumb ancestors.
 *
 * Columbus Integration Brief 03: the two region pages' trail is
 * Home › Locations › {Region}, and `/locations` is not a service hub, so the
 * hub-slug lookup below would have rendered it as plain TEXT — the breadcrumb
 * on both new pages would have had no working link back to the page they are
 * children of. Listed rather than special-cased so the next non-service
 * ancestor is a one-line add.
 */
const LIVE_STATIC_ROUTES = new Set<string>(['/locations', '/knowledge-hub']);

/**
 * Brief 188 (Track D) — Knowledge Hub topic and area pages as breadcrumb
 * ancestors. This is a SHAPE check, because this function is synchronous and
 * database-free: the trails that use it only ever pass slugs read from
 * `kh_terms` (an article's primary topic, an area's parent region), and every
 * known term slug renders 200 — an empty topic is a 200 "No articles here yet"
 * page, not a 404. No pre-188 crumb starts with /knowledge-hub, so every
 * existing sub-service / city-service / locations trail is unaffected.
 */
const KH_TERM_ROUTE = /^\/knowledge-hub\/(topic|area)\/[a-z0-9-]+$/;

/** True if a breadcrumb href points at a route that actually exists in the build. */
export function isLiveBreadcrumbRoute(href: string): boolean {
  if (href === '/') return true;
  if (LIVE_STATIC_ROUTES.has(href)) return true;
  if (KH_TERM_ROUTE.test(href)) return true;
  const cat = href.match(/^\/services\/([a-z0-9-]+)$/);
  if (cat) return LIVE_CATEGORY_SLUGS.has(cat[1]);
  const hub = href.replace(/^\//, '');
  return LIVE_HUB_SLUGS.has(hub);
}

/**
 * Human display name for a service/hub slug. Location marketing suffixes
 * (`-services-in-chicago`, `-in-chicago`, `-chicago`) are stripped so the
 * location-suffixed hubs read cleanly in a breadcrumb (e.g.
 * `clogged-drains-in-chicago` → "Clogged Drains").
 */
const LOCATION_SUFFIXES = [/-services-in-chicago$/, /-in-chicago$/, /-chicago$/];
export function serviceDisplayName(slug: string): string {
  let s = slug;
  for (const re of LOCATION_SUFFIXES) {
    if (re.test(s)) {
      s = s.replace(re, '');
      break;
    }
  }
  return s
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export interface Crumb {
  label: string;
  href: string;
}

/**
 * Breadcrumb trail for a city-service page:
 *   Home › {Category} › {Service hub} › {City} {Service} (current)
 * Category is derived from the service slug; the hub crumb points at the
 * top-level hub page (location-suffixed where applicable).
 */
export function cityServiceCrumbs(
  citySlug: string,
  cityName: string,
  serviceSlug: string,
  serviceTitle: string
): Crumb[] {
  const category = deriveCategory(serviceSlug);
  const hub = hubSlugFor(serviceSlug);
  const crumbs: Crumb[] = [{ label: 'Home', href: '/' }];
  if (category) {
    crumbs.push({ label: CATEGORY_LABELS[category], href: `/services/${category}` });
  }
  crumbs.push({ label: serviceDisplayName(hub), href: `/${hub}` });
  crumbs.push({ label: `${cityName} ${serviceTitle}`, href: `/${citySlug}/${serviceSlug}` });
  return crumbs;
}

/**
 * Breadcrumb trail for a sub-service (hub) page:
 *   Home › {Category} › {Service hub} (current)
 */
export function subServiceCrumbs(slug: string): Crumb[] {
  const category = deriveCategory(slug);
  const crumbs: Crumb[] = [{ label: 'Home', href: '/' }];
  if (category) {
    crumbs.push({ label: CATEGORY_LABELS[category], href: `/services/${category}` });
  }
  crumbs.push({ label: serviceDisplayName(slug), href: `/${slug}` });
  return crumbs;
}

/**
 * Brief 188 (Track E) — every route a Knowledge Hub topic's "Need help with
 * this?" link may point at: the 6 category hubs, Emergency Plumbing, and every
 * top-level sub-service route. Built from the same registries the routes are,
 * so the CMS offers a LIST (never a free-typed URL) and a chosen link cannot
 * point at a route the build doesn't have. The kh-terms PUT validates against
 * this same list.
 */
export interface ServiceLinkOption {
  href: string;
  label: string;
}
export function serviceLinkOptions(): ServiceLinkOption[] {
  return [
    ...CATEGORY_DEFS.filter((c) => !RETIRED_SERVICE_PAGES[`/services/${c.key}`]).map((c) => ({ href: `/services/${c.key}`, label: `${c.label} (category)` })),
    { href: '/emergency-plumbing', label: 'Emergency Plumbing' },
    ...[...SUB_SERVICE_ROUTES]
      .map((s) => ({ href: `/${s}`, label: serviceDisplayName(s) }))
      .sort((a, b) => a.label.localeCompare(b.label)),
  ];
}
export const SERVICE_LINK_HREFS: ReadonlySet<string> = new Set(serviceLinkOptions().map((o) => o.href));
