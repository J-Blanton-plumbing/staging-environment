/**
 * Sitemap RENDERING — XML serialization, the freshness (`<lastmod>`) queries,
 * and the in-process cache that keeps a bot fetch off Postgres (Brief 153,
 * Track B).
 *
 * `src/lib/sitemap/manifest.ts` decides WHICH URLs exist (registry-derived,
 * database-free, so `scripts/validate-sitemap.ts` can import it at build time).
 * This file decides what they look like on the wire.
 *
 * ─── The caching decision ──────────────────────────────────────────────────
 * Every sitemap route is still `force-dynamic`, exactly as the old flat sitemap
 * was, so a CMS publish is never hidden behind a build-time snapshot and the
 * build never has to reach a database (Brief 72). Freshness is instead bounded
 * by an in-process TTL memo, chosen over Next's `revalidate`/ISR for two
 * reasons: ISR would make these routes prerender candidates at build time (a
 * database read during `next build`, which this codebase deliberately does not
 * do), and a plain memo is legible — one map, one TTL per child, no interaction
 * with the router's data cache.
 *
 * TTLs:
 *   pages / cities / articles   15 minutes  — small queries, CMS edits show up fast
 *   city-service shards          6 hours    — ~2,800 rows each; the URL SET is
 *                                             static (registry × taxonomy) and only
 *                                             <lastmod> comes from the database
 *
 * The cache is per process. pm2 runs one instance, so that is one cache; if the
 * app is ever scaled out, each worker simply warms its own — the content is
 * identical, only the lastmod staleness window differs.
 */
import pool from '@/lib/db';
import { saReleaseAtSql, saReleasedSql } from '@/lib/cms/straight-answers';
import { CANONICAL_BASE } from '@/lib/seo';
import { SITEMAP_STATIC_PAGES } from '@/lib/sitemap-pages';
import { LIVE_SERVICE_CATEGORY_SLUGS } from '@/lib/services';
import { CODE_SERVICE_PAGES } from '@/lib/redirects/general-services';
import { SUB_SERVICE_ROUTES } from '@/lib/content/service-taxonomy';
import { CITY_REGISTRY } from '@/lib/content/cities';
import { getAllServiceSlugs } from '@/lib/content/city-services';
import { CITY_SERVICE_FOLD_REDIRECTS } from '@/lib/redirects/city-service-folds';
import { isRetiredCityService } from '@/lib/redirects/retired-city-services';
import { isRetiredCityPage } from '@/lib/redirects/office-pages';
import { isPilotNoindexTownPage } from '@/lib/city-pruning/noindex';
import { PILOT_DERIVED_REDIRECTS } from '@/lib/city-pruning/phase1';
import {
  CityServiceShard,
  SITEMAP_CHILDREN,
  citySlugsForShard,
} from '@/lib/sitemap/manifest';

/**
 * Sub-services with a full static-content fallback — routes that render 200
 * regardless of DB status, and are therefore always listed.
 *
 * THIS SET IS NOW EMPTY, and that is the correct value.
 *
 * Brief 146 (Track B) removed `gas-lines` when its static content file was
 * retired. Brief 149 (Track A) then did the same to `sewer-rodding` and
 * `hydro-jetting` — both routes are now the identical three-line
 * `SubServicePageView` shape as the other 21, reading the published
 * `sub_service_pages` row — but this set was not updated with them. It was
 * harmless while nothing could unpublish a sub-service row; Brief 159 makes it a
 * live defect, because unpublishing either page would 404 the route while the
 * sitemap kept advertising it, which is precisely the sitemap-vs-404
 * contradiction the deploy validator fails on (Brief 152, Fix 3).
 *
 * Keep it empty unless a sub-service route genuinely regains a static fallback.
 *
 * Brief 200: the nine Sewer Ecosystem v2 routes genuinely have one — they render
 * from code (src/lib/content/sewer-v2) and never read `sub_service_pages`, and
 * three of them have no row at all. Filtering them by published row would drop
 * live, indexable pages (and dropping a row would remove a page from the sitemap
 * that still serves 200), so they are listed unconditionally, with no <lastmod>:
 * a row's `updated_at` says nothing about a page that does not read it. The same
 * goes for the `/services/sewer` hub below. When the CMS follow-up brief puts
 * these pages back on the database, take the slugs it moves out of
 * SEWER_V2_SERVICE_SLUGS and the published-row rule applies to them again.
 *
 * Brief 204 did exactly that: the nine pages (and the hub) read their rows again — an unpublished
 * row 404s — so they are back under the published-row rule with a real <lastmod>, and this set is
 * empty again. The deploy seed creates and publishes the five rows that never existed BEFORE the
 * build swap, so the pages never drop out of the sitemap; the post-deploy check
 * (scripts/check-sewer-v2-live.mjs) asserts each of the 10 is listed exactly once.
 *
 * T-036: the general service pages render from code whatever their row says, so they are listed
 * unconditionally again, with no <lastmod> (a row's `updated_at` says nothing about them).
 */
const STATIC_FALLBACK_SUB_SERVICES = new Set<string>(CODE_SERVICE_PAGES);
/** T-036: `/services/*` pages that render from code: never dark, no <lastmod>. */
const CODE_CATEGORIES: ReadonlySet<string> = new Set(['plumbing', 'commercial']);

/**
 * The `<lastmod>` sources, as `[name, sql]`. Exported so
 * `scripts/verify-sitemap-queries.ts` can run the EXACT same SQL against the
 * database on deploy and fail the pipeline on a wrong column/table name — the
 * defect class that shipped 248 city URLs with no lastmod for weeks (Brief 147,
 * Track D). Keep every sitemap query in here; a query written inline elsewhere
 * would escape that check.
 *
 * Brief 153 moved this out of `src/app/sitemap.ts`, which no longer exists —
 * `/sitemap.xml` is now a Route Handler emitting a `<sitemapindex>`.
 */
export const SITEMAP_LASTMOD_SOURCES = {
  main: `SELECT slug, updated_at FROM main_pages`,
  category: `SELECT slug, updated_at FROM service_category_pages`,
  /**
   * Brief 159 (Track E1) — the pages that are NOT live.
   *
   * Every sitemap child SUBTRACTS its dark set rather than filtering to a
   * published set, for two reasons. First, these URL lists are registry- and
   * constant-derived (`SITEMAP_STATIC_PAGES`, `LIVE_SERVICE_CATEGORY_SLUGS`,
   * `CITY_REGISTRY`), and plenty of those URLs have no content row at all — so
   * "absent from the published query" is not the same statement as "not live".
   * Second, it fails OPEN: if the query errors, `safeQuery` returns [], the dark
   * set is empty, and the sitemap lists everything exactly as it did before this
   * brief. Filtering to a published set would fail CLOSED — one DB blip and the
   * sitemap ships empty. Same direction as the render gate, deliberately.
   *
   * A page with no Published version 404s, and a sitemap that still advertised it
   * would be telling Google to fetch a 404 — the exact contradiction Brief 152
   * Fix 3 fails the deploy on. Normally all of these return zero rows.
   */
  mainUnpublished: `SELECT slug FROM main_pages WHERE status = 'draft'`,
  /**
   * Brief 220 — which homepage record renders at `/` (the Live homepage switch), so the homepage's
   * lastmod follows the ACTIVE record. Read through to_jsonb so a database without the column (before
   * ensure-schema adds it) answers NULL = Classic instead of failing.
   */
  homepageActive: `SELECT to_jsonb(g) ->> 'homepage_active' AS active FROM global_settings g WHERE id = 1`,
  categoryUnpublished: `SELECT slug FROM service_category_pages WHERE status = 'draft'`,
  emergencyPlumbingUnpublished: `SELECT 1 AS dark FROM emergency_plumbing_page
          WHERE status = 'draft' AND id = (SELECT id FROM emergency_plumbing_page ORDER BY id LIMIT 1)`,
  subService: `SELECT slug, COALESCE(updated_at, created_at) AS updated_at
           FROM sub_service_pages WHERE status = 'published'`,
  // `city_pages` keys on `city_slug`, not `slug` — the same column-name trap
  // Brief 144 hit in the canonical-override resolver. This query threw
  // `column "slug" does not exist` on every request; `safeQuery` swallowed
  // it, so the 248 city URLs shipped with NO <lastmod> at all and nothing
  // surfaced but a server-log line.
  city: `SELECT city_slug AS slug, updated_at FROM city_pages WHERE status = 'published'`,
  /**
   * Brief 159 (Track E1): the cities that are NOT live. `/sitemap-cities.xml`
   * lists every registry slug regardless of whether a `city_pages` row exists
   * (most cities render from their static content file), so it cannot be built
   * from the published set alone — it has to subtract the explicitly-dark ones.
   * Normally zero rows.
   */
  cityUnpublished: `SELECT city_slug AS slug FROM city_pages WHERE status = 'draft'`,
  /** Brief 159 (Track E1): the same subtraction for the /{city}/{service} shards. */
  cityServiceUnpublished: `SELECT city_slug, service_slug
           FROM city_service_pages
          WHERE status = 'draft'`,
  // SA T-001: a watch page is listed only once its release time has passed, and its lastmod is
  // never earlier than that release (so the day it goes public reads as new to Google).
  article: `SELECT a.slug,
                  GREATEST(COALESCE(a.updated_at, a.created_at), ${saReleaseAtSql('a')}) AS updated_at
           FROM cms_articles a WHERE a.status = 'published' AND ${saReleasedSql('a')}`,
  /**
   * Brief 187 (C7): the Knowledge Hub topic and area pages that may be listed —
   * "Show in Google" ON **and** at least one published article (a region counts
   * its cities' articles, the same query-time rule the pages use). Page 1 only.
   * A non-indexable or empty term is simply absent: never a failure. <lastmod>
   * is the later of the term's own edit and its newest article's.
   * The filter matches src/lib/cms/kh-taxonomy.ts's TERM_LISTED exactly (a watch page has no body).
   */
  khTerms: `WITH pub AS (
             SELECT a.id, COALESCE(a.updated_at, a.created_at) AS ts FROM cms_articles a
              WHERE a.status = 'published' AND (((a.body->>'html') IS NOT NULL AND (a.body->>'html') <> '') OR to_jsonb(a) ->> 'template' = 'sa-watch')
                AND ${saReleasedSql('a')}
           ),
           links AS (
             SELECT at.term_id, pub.ts FROM cms_article_terms at JOIN pub ON pub.id = at.article_id
             UNION ALL
             SELECT t.parent_id, pub.ts
               FROM cms_article_terms at
               JOIN pub ON pub.id = at.article_id
               JOIN kh_terms t ON t.id = at.term_id
              WHERE t.parent_id IS NOT NULL
           )
           SELECT t.type, t.slug, GREATEST(t.updated_at, MAX(l.ts)) AS updated_at
             FROM kh_terms t JOIN links l ON l.term_id = t.id
            WHERE t.indexable
            GROUP BY t.id, t.type, t.slug, t.updated_at`,
  emergencyPlumbing: `SELECT updated_at FROM emergency_plumbing_page ORDER BY updated_at DESC NULLS LAST LIMIT 1`,
  /**
   * Brief 153: `<lastmod>` for the /{city}/{service} shards, and the ONLY query
   * that reads the 11,160-row table. It is bounded to one shard's city range
   * (~2,800 rows) and sits behind a 6-hour memo, so a crawler sweeping all five
   * children costs five bounded reads a quarter-day, not 11,160 rows a request.
   * `$1`/`$2` are the shard's half-open slug bounds; '' means unbounded.
   */
  cityService: `SELECT city_slug, service_slug, updated_at
           FROM city_service_pages
          WHERE ($1 = '' OR city_slug >= $1)
            AND ($2 = '' OR city_slug <  $2)`,
  /**
   * Brief 153: rows that declare a canonical pointing somewhere else. A page
   * that canonicalises away must never appear in a sitemap — the live validator
   * fails the deploy on exactly that (Brief 152 Fix 3). Normally zero rows.
   */
  cityServiceCanonicalOverrides: `SELECT city_slug, service_slug
           FROM city_service_pages
          WHERE canonical_url IS NOT NULL AND btrim(canonical_url) <> ''`,
} as const;

/**
 * One resilient query — a DB hiccup degrades to "no lastmod", never a 500.
 *
 * Brief 147 (Track D): the swallow is deliberate, but it was also SILENT enough
 * to hide a hard defect for weeks (see the `city_pages` note above). Failures
 * now announce themselves: a named source, the failing SQL, the Postgres error
 * code, and a greppable `SITEMAP SOURCE FAILED` banner.
 */
async function safeQuery<T extends { [k: string]: unknown }>(
  source: string,
  sql: string,
  params: unknown[] = []
): Promise<T[]> {
  try {
    const res = await pool.query(sql, params);
    return res.rows as T[];
  } catch (err) {
    const e = err as { message?: string; code?: string };
    console.error(
      `\n${'!'.repeat(72)}\n[sitemap] SITEMAP SOURCE FAILED: "${source}" — its URLs will ship with NO <lastmod>.\n` +
        `  postgres ${e.code ?? '(no code)'}: ${e.message ?? String(err)}\n` +
        `  sql: ${sql.replace(/\s+/g, ' ').trim()}\n` +
        `  A 42703/42P01 code is a code defect (wrong column/table name), not a DB hiccup — fix the query.\n` +
        `${'!'.repeat(72)}\n`
    );
    return [];
  }
}

/* ── XML ──────────────────────────────────────────────────────────────────── */

export interface SitemapEntry {
  path: string;
  lastModified?: Date;
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

/**
 * Slugs are `[a-z0-9-]` by construction, so nothing here can currently need
 * escaping — this is a correctness guard for the day a slug rule loosens, not a
 * live concern. `&` must be replaced first or it would double-escape the rest.
 */
function xmlEscape(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const absolute = (p: string) => (p && p !== '/' ? `${CANONICAL_BASE}${p}` : CANONICAL_BASE);

export function urlsetXml(entries: SitemapEntry[]): string {
  const body = entries
    .map((e) => {
      const parts = [`    <loc>${xmlEscape(absolute(e.path))}</loc>`];
      if (e.lastModified) parts.push(`    <lastmod>${e.lastModified.toISOString()}</lastmod>`);
      if (e.changeFrequency) parts.push(`    <changefreq>${e.changeFrequency}</changefreq>`);
      if (e.priority !== undefined) parts.push(`    <priority>${e.priority}</priority>`);
      return `  <url>\n${parts.join('\n')}\n  </url>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export function sitemapIndexXml(children: Array<{ path: string; lastModified?: Date }>): string {
  const body = children
    .map((c) => {
      const parts = [`    <loc>${xmlEscape(absolute(c.path))}</loc>`];
      if (c.lastModified) parts.push(`    <lastmod>${c.lastModified.toISOString()}</lastmod>`);
      return `  <sitemap>\n${parts.join('\n')}\n  </sitemap>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`;
}

/** Standard response for every sitemap route. */
export function xmlResponse(xml: string, maxAgeSeconds: number): Response {
  return new Response(xml, {
    headers: {
      'content-type': 'application/xml; charset=utf-8',
      // Mirrors the in-process TTL so an intermediary (nginx, CDN) and the app
      // agree on how stale a child may be.
      'cache-control': `public, max-age=${maxAgeSeconds}, s-maxage=${maxAgeSeconds}`,
    },
  });
}

/* ── In-process TTL cache ─────────────────────────────────────────────────── */

const TTL_FRESH_MS = 15 * 60 * 1000;
const TTL_CITY_SERVICE_MS = 6 * 60 * 60 * 1000;

interface CacheSlot {
  xml: string;
  expires: number;
}
const CACHE = new Map<string, CacheSlot>();
/** In-flight builds, so a burst of bot requests triggers ONE database read. */
const INFLIGHT = new Map<string, Promise<string>>();

async function cached(key: string, ttlMs: number, build: () => Promise<string>): Promise<string> {
  const hit = CACHE.get(key);
  const now = Date.now();
  if (hit && hit.expires > now) return hit.xml;

  const running = INFLIGHT.get(key);
  if (running) return running;

  const p = build()
    .then((xml) => {
      CACHE.set(key, { xml, expires: Date.now() + ttlMs });
      return xml;
    })
    .finally(() => {
      INFLIGHT.delete(key);
    });
  INFLIGHT.set(key, p);
  return p;
}

/** Test/ops hook — drop everything so the next request rebuilds. */
export function clearSitemapCache(): void {
  CACHE.clear();
}

/* ── Children ─────────────────────────────────────────────────────────────── */

type SlugRow = { slug: string; updated_at: Date | null };
const toMap = (rows: SlugRow[]): Map<string, Date> => {
  const m = new Map<string, Date>();
  for (const r of rows) if (r.updated_at) m.set(r.slug, new Date(r.updated_at));
  return m;
};

/** `/sitemap-pages.xml` — static pages, `/services/*`, top-level sub-services. */
export function renderPagesSitemap(): Promise<string> {
  return cached('pages', TTL_FRESH_MS, async () => {
    const [mainRows, categoryRows, subServiceRows, epRows, darkMain, darkCategory, darkEp, homeActive] =
      await Promise.all([
        safeQuery<SlugRow>('main_pages', SITEMAP_LASTMOD_SOURCES.main),
        safeQuery<SlugRow>('service_category_pages', SITEMAP_LASTMOD_SOURCES.category),
        safeQuery<SlugRow>('sub_service_pages', SITEMAP_LASTMOD_SOURCES.subService),
        safeQuery<{ updated_at: Date | null }>(
          'emergency_plumbing_page',
          SITEMAP_LASTMOD_SOURCES.emergencyPlumbing
        ),
        safeQuery<{ slug: string }>('main_pages unpublished', SITEMAP_LASTMOD_SOURCES.mainUnpublished),
        safeQuery<{ slug: string }>(
          'service_category_pages unpublished',
          SITEMAP_LASTMOD_SOURCES.categoryUnpublished
        ),
        safeQuery<{ dark: number }>(
          'emergency_plumbing_page unpublished',
          SITEMAP_LASTMOD_SOURCES.emergencyPlumbingUnpublished
        ),
        safeQuery<{ active: string | null }>('global_settings homepage_active', SITEMAP_LASTMOD_SOURCES.homepageActive),
      ]);
    const mainLastMod = toMap(mainRows);
    const categoryLastMod = toMap(categoryRows);
    const subServiceLastMod = toMap(subServiceRows);
    const epLastMod = epRows[0]?.updated_at ? new Date(epRows[0].updated_at) : undefined;

    // Brief 159 (Track E1): the dark sets. See SITEMAP_LASTMOD_SOURCES for why
    // these are subtracted rather than filtered-in.
    const darkMainSlugs = new Set(darkMain.map((r) => r.slug));
    // Brief 220: `/` takes the lastmod of the record the Live homepage switch shows — the same rule
    // the page uses (Homepage 2026 only when it is selected AND published; anything else = Classic).
    const homeSlug =
      homeActive[0]?.active === 'home-2026' && mainLastMod.has('home-2026') && !darkMainSlugs.has('home-2026') ? 'home-2026' : null;
    const darkCategorySlugs = new Set(darkCategory.map((r) => r.slug));
    const epIsDark = darkEp.length > 0;
    const darkCount = darkMainSlugs.size + darkCategorySlugs.size + (epIsDark ? 1 : 0);
    if (darkCount > 0) {
      console.warn(`[sitemap] ${darkCount} page(s) are unpublished and EXCLUDED from /sitemap-pages.xml.`);
    }

    const entries: SitemapEntry[] = [
      ...SITEMAP_STATIC_PAGES.filter((p) =>
        p.path === '/emergency-plumbing' ? !epIsDark : !(p.mainSlug && darkMainSlugs.has(p.mainSlug))
      ).map((p) => ({
        path: p.path,
        lastModified:
          p.path === '/emergency-plumbing'
            ? epLastMod
            : p.mainSlug
              ? mainLastMod.get(p.mainSlug === 'home' && homeSlug ? homeSlug : p.mainSlug)
              : undefined,
        changeFrequency: p.changeFrequency,
        priority: p.priority,
      })),
      // Brief 204: the sewer hub reads its category row again, so the Brief 200 special case
      // (ignore its draft flag, no lastmod) is gone — it follows the same rule as every category.
      ...LIVE_SERVICE_CATEGORY_SLUGS.filter((slug) => CODE_CATEGORIES.has(slug) || !darkCategorySlugs.has(slug)).map((slug) => ({
        path: `/services/${slug}`,
        lastModified: CODE_CATEGORIES.has(slug) ? undefined : categoryLastMod.get(slug),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      })),
      // DB failure fallback: if the published-slug query returned nothing at
      // all, keep the static-fallback pair (they 200 no matter what) and skip
      // the rest rather than advertising pages that may be unpublished.
      ...SUB_SERVICE_ROUTES.filter(
        (slug) =>
          subServiceRows.some((r) => r.slug === slug) || STATIC_FALLBACK_SUB_SERVICES.has(slug)
      ).map((slug) => ({
        path: `/${slug}`,
        lastModified: STATIC_FALLBACK_SUB_SERVICES.has(slug) ? undefined : subServiceLastMod.get(slug),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })),
    ];
    return urlsetXml(entries);
  });
}

/** `/sitemap-cities.xml` — the `/{city}` landing pages. */
export function renderCitiesSitemap(): Promise<string> {
  return cached('cities', TTL_FRESH_MS, async () => {
    const [lastModRows, darkRows] = await Promise.all([
      safeQuery<SlugRow>('city_pages', SITEMAP_LASTMOD_SOURCES.city),
      safeQuery<{ slug: string }>('city_pages unpublished', SITEMAP_LASTMOD_SOURCES.cityUnpublished),
    ]);
    const cityLastMod = toMap(lastModRows);
    // Brief 159 (Track E1): a city taken off the site 404s, so it must leave the
    // sitemap too. SUBTRACTED rather than filtered-in because this file lists
    // every registry slug — most cities have no `city_pages` row at all and
    // render from their static content file, so "not in the published query" is
    // not the same statement as "not live". A DB failure yields an empty dark
    // set, i.e. the pre-Brief-159 behaviour: list everything. Failing open here
    // matches the render gate, which also fails open.
    const dark = new Set(darkRows.map((r) => r.slug));
    if (dark.size > 0) {
      console.warn(`[sitemap] ${dark.size} city page(s) are unpublished and EXCLUDED from /sitemap-cities.xml.`);
    }
    return urlsetXml(
      // Brief 227: a retired city page 301s to its office page — never advertised (manifest.ts).
      // Brief 230: a City Pruning pilot Tier 4 town page is live but `noindex, follow` (manifest.ts).
      CITY_REGISTRY.filter((c) => !dark.has(c.slug) && !isRetiredCityPage(c.slug) && !isPilotNoindexTownPage(c.slug)).map((c) => ({
        path: `/${c.slug}`,
        lastModified: cityLastMod.get(c.slug),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      }))
    );
  });
}

/**
 * `/sitemap-articles.xml` — published Knowledge Hub articles, plus (Brief 187)
 * the indexable topic and area pages. They share this child because they are
 * the same section and the same freshness class; adding a new child would mean
 * a new route and manifest entry for what is, today, a handful of URLs.
 * A term query failure fails OPEN in the safe direction for a new page type:
 * the articles are still listed and the term pages are simply left out.
 */
export function renderArticlesSitemap(): Promise<string> {
  return cached('articles', TTL_FRESH_MS, async () => {
    const [rows, termRows] = await Promise.all([
      safeQuery<SlugRow>('cms_articles', SITEMAP_LASTMOD_SOURCES.article),
      safeQuery<{ type: 'topic' | 'location'; slug: string; updated_at: Date | null }>(
        'kh_terms (topic / area pages)',
        SITEMAP_LASTMOD_SOURCES.khTerms
      ),
    ]);
    return urlsetXml([
      ...termRows
        .sort((a, b) => a.type.localeCompare(b.type) || a.slug.localeCompare(b.slug))
        .map((t) => ({
          path: `/knowledge-hub/${t.type === 'topic' ? 'topic' : 'area'}/${t.slug}`,
          lastModified: t.updated_at ? new Date(t.updated_at) : undefined,
          changeFrequency: 'weekly' as const,
          priority: 0.6,
        })),
      ...rows.map((a) => ({
        path: `/knowledge-hub/${a.slug}`,
        lastModified: a.updated_at ? new Date(a.updated_at) : undefined,
        changeFrequency: 'monthly' as const,
        priority: 0.5,
      })),
    ]);
  });
}

/**
 * `/sitemap-city-services-N.xml` — the `/{city}/{service}` combos in one shard.
 *
 * The URL SET is entirely registry-derived and needs no database: the route
 * renders whenever `getCity()` and `getCityService()` both resolve. Two bounded
 * queries add freshness and safety on top — `<lastmod>` for the shard's cities,
 * and the (normally empty) set of rows that canonicalise elsewhere, which are
 * excluded because a sitemap must list only self-canonical URLs.
 */
export function renderCityServiceShard(shard: CityServiceShard): Promise<string> {
  return cached(`city-services-${shard.id}`, TTL_CITY_SERVICE_MS, async () => {
    const [lastModRows, overrideRows, darkRows] = await Promise.all([
      safeQuery<{ city_slug: string; service_slug: string; updated_at: Date | null }>(
        `city_service_pages (shard ${shard.id})`,
        SITEMAP_LASTMOD_SOURCES.cityService,
        [shard.from, shard.to]
      ),
      safeQuery<{ city_slug: string; service_slug: string }>(
        'city_service_pages canonical_url overrides',
        SITEMAP_LASTMOD_SOURCES.cityServiceCanonicalOverrides
      ),
      // Brief 159 (Track E1): city-service pages taken off the site. Subtracted
      // for the same reason as the cities file — the URL set here is
      // registry-derived, so "not live" cannot be inferred from a missing row.
      safeQuery<{ city_slug: string; service_slug: string }>(
        'city_service_pages unpublished',
        SITEMAP_LASTMOD_SOURCES.cityServiceUnpublished
      ),
    ]);

    const lastMod = new Map<string, Date>();
    for (const r of lastModRows) {
      if (r.updated_at) lastMod.set(`${r.city_slug}/${r.service_slug}`, new Date(r.updated_at));
    }
    const canonicalisesElsewhere = new Set(
      overrideRows.map((r) => `${r.city_slug}/${r.service_slug}`)
    );
    if (canonicalisesElsewhere.size > 0) {
      console.warn(
        `[sitemap] ${canonicalisesElsewhere.size} city-service row(s) declare a canonical_url ` +
          'override and are EXCLUDED from the sitemap (a sitemap lists only self-canonical URLs).'
      );
    }

    const unpublished = new Set(darkRows.map((r) => `${r.city_slug}/${r.service_slug}`));
    if (unpublished.size > 0) {
      console.warn(
        `[sitemap] ${unpublished.size} city-service page(s) are unpublished and EXCLUDED from the sitemap.`
      );
    }

    // Brief 211: retired slugs (`/{city}/plumbing-services`) 301 to the hub — never listed.
    const services = getAllServiceSlugs().filter((s) => !isRetiredCityService(s)).sort();
    const entries: SitemapEntry[] = [];
    for (const city of citySlugsForShard(shard)) {
      for (const service of services) {
        const key = `${city}/${service}`;
        if (canonicalisesElsewhere.has(key)) continue;
        if (unpublished.has(key)) continue;
        // Brief 209 go-live: folded into a V2 page and 301'd — never advertise a redirect source.
        if (Object.prototype.hasOwnProperty.call(CITY_SERVICE_FOLD_REDIRECTS, `/${key}`)) continue;
        // Brief 229: a pilot hub's copies of its legacy hub's folds 301 too.
        if (Object.prototype.hasOwnProperty.call(PILOT_DERIVED_REDIRECTS, `/${key}`)) continue;
        entries.push({
          path: `/${key}`,
          lastModified: lastMod.get(key),
          changeFrequency: 'monthly',
          priority: 0.4,
        });
      }
    }
    return urlsetXml(entries);
  });
}

/**
 * `/sitemap.xml` — the index. No database: a child's own `<lastmod>` would mean
 * building that child, which is the cost the index exists to avoid.
 */
export function renderSitemapIndex(): string {
  return sitemapIndexXml(SITEMAP_CHILDREN.map((c) => ({ path: c.path })));
}

export const SITEMAP_TTL = {
  fresh: TTL_FRESH_MS / 1000,
  cityService: TTL_CITY_SERVICE_MS / 1000,
} as const;
