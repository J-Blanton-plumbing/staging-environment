/**
 * Brief 187 — Knowledge Hub taxonomy: the CLIENT-SAFE half.
 *
 * Types, constants and the pure normaliser shared by the article editor (a
 * client component), the server queries in `kh-taxonomy.ts`, the article
 * publish writer and the Stop 1 / Stop 2 backfill scripts. No database import
 * here, so this file can be bundled into the admin UI.
 */

export type KhTermType = 'topic' | 'location';

/** One row of `kh_terms`, as the app sees it. */
export interface KhTerm {
  id: number;
  type: KhTermType;
  slug: string;
  name: string;
  /** Locations only: the region a city belongs to. NULL on topics and regions. */
  parentId: number | null;
  parentSlug: string | null;
  parentName: string | null;
  /** Locations only: the matching `CITY_REGISTRY` slug (city) or `/locations/{slug}` (region). */
  registrySlug: string | null;
  introHtml: string;
  metaTitle: string | null;
  metaDescription: string | null;
  /** The "Show in Google" switch. */
  indexable: boolean;
  /**
   * Brief 233 (A2): the "Show in topic filter" switch. Topics only — false keeps
   * the topic out of every TopicFilterRow (hub + topic pages) however many
   * articles it has. Seasonal and Straight Answers start false (Marketing
   * decision 4); every other topic is true (the column default).
   */
  showInFilter: boolean;
  sortOrder: number;
  /**
   * Brief 188 (Track E): the topic's "Need help with this?" link — a live
   * service/category/hub route chosen from a list, never free-typed. Shown only
   * when BOTH href and text are set. Always null on locations.
   */
  serviceHref: string | null;
  serviceCtaText: string | null;
  /**
   * Published articles filed under this term. A region counts its own tags AND
   * every child city's (a city tag implies its region at query time).
   */
  publishedCount: number;
}

/** The minimum a chip needs. */
export interface KhTermRef {
  slug: string;
  name: string;
}

/**
 * An article's tags as stored in a DRAFT VERSION (`page_drafts.content.terms`)
 * and as sent by the editor. Keyed by SLUG, not id: ids are not portable between
 * databases (dev / staging / production), slugs are.
 */
export interface ArticleTermSelection {
  primary: string | null;
  secondary: string[];
  locations: string[];
}

/** An article's tags, resolved for display. */
export interface ArticleTermsDisplay {
  /** Brief 188: the primary topic also carries its service link (Track E), when it has one. */
  primary: (KhTermRef & { serviceHref?: string | null; serviceCtaText?: string | null }) | null;
  secondary: KhTermRef[];
  /** Regions first, then cities. `isCity` tells them apart (the E2 masthead prefers a city chip). */
  locations: (KhTermRef & { isCity?: boolean })[];
}

/** Brief 188 (Track B2): hand-picked related articles, at most this many. */
export const KH_MAX_RELATED = 3;

/**
 * Hand-picked related articles as stored in a DRAFT VERSION
 * (`page_drafts.content.related`) — article SLUGS in display order. Same
 * contract as `terms`: ABSENT (null) = leave the live picks alone on publish;
 * an explicit [] clears them.
 */
export function normalizeRelatedSelection(raw: unknown, selfSlug?: string): string[] | null {
  if (!Array.isArray(raw)) return null;
  const out: string[] = [];
  for (const v of raw) {
    if (typeof v !== 'string') continue;
    const s = v.trim();
    if (!s || s === selfSlug || out.includes(s)) continue;
    out.push(s);
    if (out.length >= KH_MAX_RELATED) break;
  }
  return out;
}

export const EMPTY_TERM_SELECTION: ArticleTermSelection = { primary: null, secondary: [], locations: [] };

/** Brief 233 (A1): the topic formerly "Company News" (same kh_terms row, renamed in place). */
export const KH_TOPIC_IN_THE_COMMUNITY = 'in-the-community';
/** Brief 233 (A2): a SECONDARY topic; when an article carries it, its breadcrumb shows it (decision 2). */
export const KH_TOPIC_SEASONAL = 'seasonal';
/** Brief 233 (A2): the PRIMARY topic of every Straight Answers watch page (decision 3). */
export const KH_TOPIC_STRAIGHT_ANSWERS = 'straight-answers';

/**
 * The topics, in display order. SEED data only — `kh_terms` is the source of
 * truth once seeded (the Brief 187 seed inserts with ON CONFLICT DO NOTHING).
 *
 * Brief 233: "Company News" is now "In the Community" — the seed MUST carry the
 * new slug, or every deploy would re-insert an empty "Company News" topic next
 * to the renamed row (the resurrection trap; the rename itself is
 * scripts/migrate-brief-233-kh-taxonomy.ts, which deploy.sh runs BEFORE the 187
 * seed). Seasonal and Straight Answers start noindex and out of the filter row
 * (Marketing decisions 4 + 5): `indexable` / `showInFilter` apply ONLY when the
 * row is first inserted — an admin's later switch is never overwritten.
 */
export const KH_TOPIC_SEED: readonly { slug: string; name: string; indexable?: boolean; showInFilter?: boolean }[] = [
  { slug: 'sewers', name: 'Sewers' },
  { slug: 'drains', name: 'Drains' },
  { slug: 'water-heaters', name: 'Water Heaters' },
  { slug: 'gas-lines', name: 'Gas Lines' },
  { slug: 'water-quality', name: 'Water Quality' },
  { slug: 'emergency', name: 'Emergency' },
  { slug: 'commercial', name: 'Commercial' },
  { slug: 'plumbing-tips', name: 'Plumbing Tips' },
  { slug: KH_TOPIC_IN_THE_COMMUNITY, name: 'In the Community' },
  { slug: KH_TOPIC_SEASONAL, name: 'Seasonal', indexable: false, showInFilter: false },
  { slug: KH_TOPIC_STRAIGHT_ANSWERS, name: 'Straight Answers', indexable: false, showInFilter: false },
];

/**
 * Brief 233 (A1): topic slugs that were renamed. Versions store terms BY SLUG
 * (Brief 187) and old versions are never rewritten, so every place that turns a
 * stored slug into a term resolves through this map first — republishing a
 * pre-rename version keeps its topic instead of silently dropping it.
 */
export const KH_LEGACY_TOPIC_SLUGS: Readonly<Record<string, string>> = {
  'company-news': KH_TOPIC_IN_THE_COMMUNITY,
};
/** Old topic NAMES (the Brief 187 CSV names topics by name), lower-cased → today's slug. */
export const KH_LEGACY_TOPIC_NAMES: Readonly<Record<string, string>> = {
  'company news': KH_TOPIC_IN_THE_COMMUNITY,
};

/** A stored topic slug → today's slug (unchanged unless it was renamed). */
export function resolveTopicSlug(slug: string): string {
  return KH_LEGACY_TOPIC_SLUGS[slug] ?? slug;
}

/** Articles per page on the hub, topic and area pages — the hub's historical PAGE_SIZE. */
export const KH_PAGE_SIZE = 9;

/** Secondary topics an article may carry, in addition to its one primary topic. */
export const KH_MAX_SECONDARY_TOPICS = 2;

/** A city page switches to its tagged articles once it (or its region) has at least this many. */
export const KH_CITY_ARTICLE_THRESHOLD = 3;

export const khTopicHref = (slug: string) => `/knowledge-hub/topic/${slug}`;
export const khAreaHref = (slug: string) => `/knowledge-hub/area/${slug}`;

const asSlugList = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((s): s is string => typeof s === 'string' && s.trim() !== '').map((s) => s.trim()) : [];

/**
 * Coerce an untrusted value (a draft's stored content, a request body) into a
 * valid selection, or `null` when the value carries no `terms` at all.
 *
 * `null` is meaningful and is NOT the same as "no tags": a version saved before
 * Brief 187 has no `terms` key, and publishing it must leave the article's tags
 * alone rather than wipe them. An explicit empty selection DOES clear them.
 *
 * Rules applied here (the writer re-applies them against the real term list):
 *   • the primary topic is never also a secondary topic;
 *   • at most KH_MAX_SECONDARY_TOPICS secondaries, first ones win;
 *   • duplicates dropped, order kept.
 */
export function normalizeTermSelection(raw: unknown): ArticleTermSelection | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  // Brief 233: legacy topic slugs resolve here, so the publish writer AND the
  // editor's load path both see today's slug (old versions are never rewritten).
  const primary = typeof r.primary === 'string' && r.primary.trim() ? resolveTopicSlug(r.primary.trim()) : null;
  const secondary = Array.from(new Set(asSlugList(r.secondary).map(resolveTopicSlug)))
    .filter((s) => s !== primary)
    .slice(0, KH_MAX_SECONDARY_TOPICS);
  const locations = Array.from(new Set(asSlugList(r.locations)));
  return { primary, secondary, locations };
}

/**
 * Brief 233: a Straight Answers watch page is ALWAYS filed under the Straight Answers topic, as its
 * primary topic — its breadcrumb leads there, so the topic page must list it without anyone tagging
 * it by hand. Whatever primary it had becomes its first secondary topic. Applied when a watch-page
 * version is saved (drafts.ts) and when it is published (article-pages.ts).
 */
export function withStraightAnswersTopic(sel: ArticleTermSelection | null): ArticleTermSelection {
  const s = sel ?? { primary: null, secondary: [], locations: [] };
  if (s.primary === KH_TOPIC_STRAIGHT_ANSWERS) return s;
  const secondary = [s.primary, ...s.secondary]
    .filter((t): t is string => !!t && t !== KH_TOPIC_STRAIGHT_ANSWERS)
    .slice(0, KH_MAX_SECONDARY_TOPICS);
  return { primary: KH_TOPIC_STRAIGHT_ANSWERS, secondary, locations: s.locations };
}

export function sameTermSelection(a: ArticleTermSelection, b: ArticleTermSelection): boolean {
  const key = (s: ArticleTermSelection) =>
    JSON.stringify([s.primary, [...s.secondary].sort(), [...s.locations].sort()]);
  return key(a) === key(b);
}
