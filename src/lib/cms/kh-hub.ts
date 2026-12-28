/**
 * T-003 — data for the Knowledge Hub landing page (`/knowledge-hub`), the hub approved in
 * Prototipos/Hub/index.html. Server only.
 *
 * Every section of the hub is fed from the database: the season module from the Seasonal topic, the
 * Straight Answers section from the published watch pages, Latest Articles from the articles, In the
 * Community from its topic, the Browse by Problem counts from the topics. Each reader here NEVER
 * throws (a failure returns nothing and its section is left out), except `listHubLatest`, whose
 * caller renders the retryable notice — the same contract `listHubArticles` had.
 */
import pool from '@/lib/db';
import { HUB_ORDER, PUBLISHED, listTerms } from '@/lib/cms/kh-taxonomy';
import {
  KH_TOPIC_IN_THE_COMMUNITY,
  KH_TOPIC_SEASONAL,
  KH_TOPIC_STRAIGHT_ANSWERS,
  type KhTermRef,
} from '@/lib/cms/kh-taxonomy-types';
import { FALLBACK_ARTICLE_IMAGE } from '@/lib/cms/related-articles';
import { normalizeSa, parseYouTubeId, saReleasedSql, youTubeThumbnail } from '@/lib/cms/straight-answers';

/** The label of the version the migration wrote for a page that was already live (as in [slug]/page.tsx). */
const BASELINE_VERSION_LABEL = 'Version 1 — live';

/** Latest Articles: page 1 is the prototype's 2 × 2; `?page=2…` list the rest, this many a page. */
export const HUB_FIRST_PAGE_SIZE = 4;
export const HUB_PAGE_SIZE = 12;
/** The In the Community column on page 1. */
export const HUB_COMMUNITY_COUNT = 2;
/** The season module: one large tile + two small. */
export const HUB_SEASON_COUNT = 3;
/** Straight Answers: the featured video + this many in the list. */
export const HUB_VIDEO_LIST = 4;

export interface HubCard {
  slug: string;
  href: string;
  title: string;
  /** Never empty. */
  image: string;
  topic: KhTermRef | null;
  /** "Nov 27" — only when the article's own page shows a date (see SHOWN_DATE). */
  date: string;
}

export interface HubVideo {
  slug: string;
  href: string;
  title: string;
  /** The card thumbnail; the YouTube thumbnail when the page has none. May be ''. */
  image: string;
  /** The page's excerpt: the one line under the featured video. */
  hook: string;
  videoId: string;
  duration: number;
}

export interface HubLatestPage {
  articles: HubCard[];
  total: number;
  page: number;
  pageCount: number;
}

/**
 * The date a card may show = the date the article page itself shows (blogPostingDates' rule):
 *   • not a WordPress import → its first editorial publish, else created_at;
 *   • an import rewritten as a Guide (T-002) → the first publish of its P2 version;
 *   • any other import → none (its created_at is the import's timestamp).
 */
const SHOWN_DATE = `
  CASE
    WHEN a.wp_post_id IS NULL THEN COALESCE(
      (SELECT min(d.published_at) FROM page_drafts d
        WHERE d.page_type = 'article' AND d.page_slug = a.slug AND d.published_at IS NOT NULL AND d.label <> $1),
      a.created_at)
    WHEN to_jsonb(a) ->> 'template' = 'article-p2' THEN
      (SELECT min(d.published_at) FROM page_drafts d
        WHERE d.page_type = 'article' AND d.page_slug = a.slug AND d.published_at IS NOT NULL
          AND d.content->>'template' = 'article-p2')
  END`;

const CARD_COLUMNS = `a.id, a.slug, a.title, a.image, ${SHOWN_DATE} AS shown_date,
  (SELECT t.slug FROM cms_article_terms at JOIN kh_terms t ON t.id = at.term_id AND t.type = 'topic'
    WHERE at.article_id = a.id AND at.is_primary LIMIT 1) AS topic_slug,
  (SELECT t.name FROM cms_article_terms at JOIN kh_terms t ON t.id = at.term_id AND t.type = 'topic'
    WHERE at.article_id = a.id AND at.is_primary LIMIT 1) AS topic_name`;

/** Articles whose PRIMARY topic is one of these slugs ($n = text[]). */
const primaryIn = (param: string) => `EXISTS (
  SELECT 1 FROM cms_article_terms at JOIN kh_terms t ON t.id = at.term_id AND t.type = 'topic'
   WHERE at.article_id = a.id AND at.is_primary AND t.slug = ANY(${param}::text[]))`;
/** Articles tagged (primary or secondary) with this topic slug ($n = text). */
const taggedWith = (param: string) => `EXISTS (
  SELECT 1 FROM cms_article_terms at JOIN kh_terms t ON t.id = at.term_id AND t.type = 'topic'
   WHERE at.article_id = a.id AND t.slug = ${param})`;

type CardRow = {
  id: number; slug: string; title: string; image: string | null; shown_date: Date | string | null;
  topic_slug: string | null; topic_name: string | null;
};

const DATE_FMT = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'America/Chicago' });

function toCard(r: CardRow): HubCard {
  const d = r.shown_date ? new Date(r.shown_date) : null;
  return {
    slug: r.slug,
    href: `/knowledge-hub/${r.slug}`,
    title: r.title,
    image: (r.image ?? '').trim() || FALLBACK_ARTICLE_IMAGE,
    topic: r.topic_slug && r.topic_name ? { slug: r.topic_slug, name: r.topic_name } : null,
    date: d && !Number.isNaN(d.getTime()) ? DATE_FMT.format(d) : '',
  };
}

/** Latest Articles leaves out what has its own section: In the Community, the watch pages and anything tagged Seasonal. */
const LATEST_EXCLUDED = [KH_TOPIC_IN_THE_COMMUNITY, KH_TOPIC_STRAIGHT_ANSWERS];
const LATEST_SEASONAL = 'seasonal';
const latestWhere = (excluded: string, seasonal: string) => `${PUBLISHED} AND NOT ${primaryIn(excluded)} AND NOT ${taggedWith(seasonal)}`;

export function hubPageCount(total: number): number {
  return total <= HUB_FIRST_PAGE_SIZE ? 1 : 1 + Math.ceil((total - HUB_FIRST_PAGE_SIZE) / HUB_PAGE_SIZE);
}

/**
 * One page of Latest Articles, newest first (the hub's order). Page 1 = the first 4; page n ≥ 2 =
 * 12 a page after those. Throws: the page renders its retryable notice.
 */
export async function listHubLatest(page: number): Promise<HubLatestPage> {
  const limit = page <= 1 ? HUB_FIRST_PAGE_SIZE : HUB_PAGE_SIZE;
  const offset = page <= 1 ? 0 : HUB_FIRST_PAGE_SIZE + (page - 2) * HUB_PAGE_SIZE;
  const [rows, count] = await Promise.all([
    pool.query<CardRow>(
      `SELECT ${CARD_COLUMNS} FROM cms_articles a WHERE ${latestWhere('$2', '$5')} ORDER BY ${HUB_ORDER} LIMIT $3 OFFSET $4`,
      [BASELINE_VERSION_LABEL, LATEST_EXCLUDED, limit, offset, LATEST_SEASONAL]
    ),
    pool.query<{ n: string }>(`SELECT count(*) AS n FROM cms_articles a WHERE ${latestWhere('$1', '$2')}`, [LATEST_EXCLUDED, LATEST_SEASONAL]),
  ]);
  const total = Number(count.rows[0].n) || 0;
  return { articles: rows.rows.map(toCard), total, page, pageCount: hubPageCount(total) };
}

/** The newest In the Community posts (primary topic). Never throws. */
export async function getHubCommunity(limit = HUB_COMMUNITY_COUNT): Promise<HubCard[]> {
  try {
    const res = await pool.query<CardRow>(
      `SELECT ${CARD_COLUMNS} FROM cms_articles a WHERE ${PUBLISHED} AND ${primaryIn('$2')} ORDER BY ${HUB_ORDER} LIMIT $3`,
      [BASELINE_VERSION_LABEL, [KH_TOPIC_IN_THE_COMMUNITY], limit]
    );
    return res.rows.map(toCard);
  } catch (err) {
    console.error('[kh-hub] In the Community unavailable:', (err as Error).message);
    return [];
  }
}

/**
 * The season module: the published articles tagged Seasonal. `picked` (the admin's slugs, in order)
 * go first — each only while it is published AND still tagged Seasonal — then the newest others.
 * Never throws.
 */
export async function getHubSeasonal(picked: readonly string[] = [], limit = HUB_SEASON_COUNT): Promise<HubCard[]> {
  try {
    const res = await pool.query<CardRow>(
      `SELECT ${CARD_COLUMNS} FROM cms_articles a WHERE ${PUBLISHED} AND ${taggedWith('$2')} ORDER BY ${HUB_ORDER} LIMIT 24`,
      [BASELINE_VERSION_LABEL, KH_TOPIC_SEASONAL]
    );
    const all = res.rows.map(toCard);
    const bySlug = new Map(all.map((c) => [c.slug, c]));
    const first = picked.flatMap((s) => (bySlug.has(s) ? [bySlug.get(s) as HubCard] : []));
    const seen = new Set(first.map((c) => c.slug));
    return [...first, ...all.filter((c) => !seen.has(c.slug))].slice(0, limit);
  } catch (err) {
    console.error('[kh-hub] season module unavailable:', (err as Error).message);
    return [];
  }
}

/**
 * The published watch pages, newest video first; `featuredSlug` (when it is one of them) goes first.
 * Never throws.
 */
export async function getHubVideos(featuredSlug = '', limit = 1 + HUB_VIDEO_LIST): Promise<HubVideo[]> {
  try {
    const res = await pool.query<{ slug: string; title: string; excerpt: string | null; image: string | null; v2: unknown }>(
      `SELECT a.slug, a.title, a.excerpt, a.image, to_jsonb(a) -> 'v2' AS v2
         FROM cms_articles a
        WHERE a.status = 'published' AND to_jsonb(a) ->> 'template' = 'sa-watch' AND ${saReleasedSql('a')}
        ORDER BY (to_jsonb(a) -> 'v2' -> 'sa' ->> 'upload_date') DESC NULLS LAST, ${HUB_ORDER}
        LIMIT 24`
    );
    const all = res.rows.flatMap((r): HubVideo[] => {
      const sa = normalizeSa((r.v2 as { sa?: unknown } | null)?.sa);
      const videoId = parseYouTubeId(sa.video_id);
      if (!videoId) return [];
      return [{
        slug: r.slug,
        href: `/knowledge-hub/${r.slug}`,
        title: r.title,
        image: (r.image ?? '').trim() || youTubeThumbnail(videoId),
        hook: (r.excerpt ?? '').trim(),
        videoId,
        duration: sa.duration,
      }];
    });
    const lead = all.find((v) => v.slug === featuredSlug.trim());
    return (lead ? [lead, ...all.filter((v) => v !== lead)] : all).slice(0, limit);
  } catch (err) {
    console.error('[kh-hub] Straight Answers unavailable:', (err as Error).message);
    return [];
  }
}

/** Published-content count per topic slug (what its topic page lists). Never throws. */
export async function getHubTopicCounts(): Promise<Map<string, number>> {
  try {
    const terms = await listTerms();
    return new Map(terms.filter((t) => t.type === 'topic').map((t) => [t.slug, t.publishedCount]));
  } catch (err) {
    console.error('[kh-hub] topic counts unavailable:', (err as Error).message);
    return new Map();
  }
}
