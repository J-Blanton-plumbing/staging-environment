/**
 * Brief 212 (Track A = Brief 206 Tracks B–E) — the City Hub CMS content model. Pure and client-safe
 * (the admin editor imports it too).
 *
 * Storage (Brief 206 §4, approved by Marketing 2026-10-15):
 *   - `city_pages.hub_content`      → `CityHubStored` (one per city on the "City Hub" template)
 *   - `city_pages.pre_hub_template` → the template the city was on before it was switched to City Hub
 *   - `city_pages.template_type`    → 'city-hub'
 *   - meta title/description        → the row's existing `meta_title` / `meta_description`, suffix-free,
 *                                     read ONLY when the row is a City Hub with hub content
 *   - the sections every hub shares → `main_pages` row `city-hubs` (`page_type 'city-hub-shared'`),
 *                                     content `CityHubShared`, edited at /admin/city-hubs
 * A version (`page_drafts.content`) of a hub is `CityHubDraftContent` (`template: 'city-hub'`), of the
 * shared record `CityHubSharedDraftContent` (`template: 'city-hub-shared'`). A city version WITHOUT the
 * marker is "old-shaped" (the pre-hub layout): opened read-only, never published onto a City Hub row.
 *
 * Strings are stored exactly as they render (typographic ’, `[label](/href)` for an inline link — the
 * only markup `CityHubView` understands). Phone numbers are never stored: every phone position renders
 * from Global Settings, and the phone REGION is derived from the city's state (never a field).
 */
import { clone } from '@/lib/cms-v2/shared';
import { renderRatingField, ratingShownIn, type RatingTokenContext } from '@/lib/cms/tokens';
import { aggregateRatingJsonLd, type AggregateRatingNode } from '@/lib/schema/aggregate-rating';
import { organizationRef } from '@/lib/schema/organization-ref';

export const CITY_HUB_TEMPLATE = 'city-hub';
export const CITY_HUB_SHARED_TEMPLATE = 'city-hub-shared';
/** The `main_pages` row (and `page_drafts.page_slug`) of the shared record. */
export const CITY_HUB_SHARED_SLUG = 'city-hubs';
/** `page_drafts.page_type` of the shared record (an alias of canonical `main`). */
export const CITY_HUB_SHARED_PAGE_TYPE = 'city-hub-shared';

export const PRE_HUB_ARCHIVE_LABEL = 'Pre-hub archive (2026-10)';
/**
 * Brief 227 — the archive of a legacy city page RETIRED in favour of an office page (the
 * `/columbus-german-village` row; its replacement is a new slug, so the row itself is never
 * overwritten). Same `_archive.columns` recipe and the same Restore as a pre-hub archive.
 */
export const PRE_OFFICE_ARCHIVE_LABEL = 'Pre-office archive (2026-11)';
/** Brief 216 (Track A) — the Batch 1–2 hub update. */
export const HUB_V2_REVIEWS_GBP_LABEL = 'Version 2 — Office reviews + GBP schema (2026-10)';
export const HUB_V1_LABEL = 'Version 1 — City Hub';
export const SHARED_V1_LABEL = 'Version 1 — Shared across all City Hubs';
export const OLD_HUB_SHAPE_MESSAGE = "This version uses the old pre-hub layout and can't be edited or published here.";

export interface HubImage {
  src: string;
  alt: string;
}

/** A hero photo set: desktop 2000w (+1100w srcset), the ≤900px `<source>`, alt and intrinsic size. */
export interface HubPhoto {
  src: string;
  src1100: string;
  mobile: string;
  alt: string;
  width: number;
  height: number;
}

export interface HubCard {
  title: string;
  href: string;
  desc: string;
  image: HubImage;
}

export interface HubReview {
  name: string;
  /** Google Business Profile review link; null → no "Read on Google" line. */
  url: string | null;
  text: string;
}

/** Hero crop modifiers that exist in city-hubs.css. Locked per page (Brief 206 decision 5). */
export type HubCrop = 'standard' | 'columbus';

/**
 * Brief 216 (Track C3) — the hero layout. 'split' (the default, and every hub before Brief 216): the
 * photo in the right of the hero beside a solid Midnight text column. 'full-bleed': the Sewer hub hero
 * treatment — a full-width background (the video, else the photo) under a soft Midnight overlay.
 * Stored only as 'full-bleed' (absent = 'split'), so every existing hub's stored content is unchanged.
 */
export type HubHeroLayout = 'split' | 'full-bleed';
export const HUB_HERO_LAYOUTS: readonly HubHeroLayout[] = ['split', 'full-bleed'];

/** Brief 216 — a full-bleed hero's background video (https, on the project's CloudFront / S3 hosts). */
export interface HubHeroVideo {
  src: string;
  poster: string;
  /** Optional portrait / mobile cut, played below 781px. */
  srcMobile?: string;
}

// ── Brief 227 — the OFFICE PAGE pieces (German Village). Every one is optional and absent on every
// other hub, so their stored shape and their rendering are unchanged (the view puts each piece in the
// JSX slot of the element it replaces — never a new sibling — so their RSC payload is unchanged too).

/** A visible breadcrumb above the hero eyebrow (+ its BreadcrumbList JSON-LD). */
export interface HubBreadcrumb {
  /** The linked steps, in order (e.g. Locations / Central Ohio / Columbus). */
  trail: Array<{ label: string; href: string }>;
  /** The current page (not linked). */
  current: string;
}

/** The featured service tile that replaces the card grid. */
export interface HubFeatured {
  eyebrow: string;
  title: string;
  href: string;
  intro: string;
  /** The button label (it links to `href`). */
  cta: string;
  image: HubImage;
}

/** The plain-text neighborhood panel that replaces the linked communities line. */
export interface HubNeighborhoods {
  h3: string;
  /** Plain text, no links; also the office's `areaServed` in its Plumber JSON-LD. */
  names: string[];
  closing: string;
  /** The panel's `data-state-url` / `data-state-name`. */
  stateUrl: string;
  stateName: string;
}

/** Per-page financing banner copy (one H2 element; the mobile text swaps in by CSS). */
export interface HubFinOverride {
  labelTop: string;
  labelValue: string;
  h2: string;
  h2Mobile: string;
  body: string;
}

/** Per-page No Drip Club box copy (the mascot, button link and the page's sentence stay as they are). */
export interface HubNdcOverride {
  eyebrow: string;
  eyebrowMobile: string;
  h2: string;
  benefits: string[];
  cta: string;
}

// ── Brief 229 — the Tier 1 City Hub template v7 (City Pruning Phase 1 Pilot). Every piece is optional
// and absent on every hub but the 3 pilot hubs (/mokena-il, /tinley-park-il, /skokie-il), so their
// stored shape and rendering are unchanged (each renders in the JSX slot of what it replaces).

/** The v7 "Do We Serve Your Town?" panel (`.cb-panel#service-areas`) under the office map band. */
export interface HubServiceAreas {
  /** "Do We Serve Your Town?" (12+ towns, with search) or "Communities We Serve Near {City}". */
  h3: string;
  /** The line under the heading (search variant only), e.g. "16 communities near Highland Park. …". */
  intro?: string;
  /** A to Z. A Tier 3 town carries its page's `href`; every other town is plain text. */
  towns: Array<{ label: string; href?: string }>;
  closing: string;
  /** The panel's `data-state-url` / `data-state-name` (the no-match line links to the state page). */
  stateUrl: string;
  stateName: string;
}

/** Brief 229 (Track E) — a page's own title rule. `suffix: false` = the title renders exactly as stored. */
export interface HubSeo {
  titleSuffix: false;
}

/** One city's hub content (`city_pages.hub_content`). */
export interface CityHubStored {
  schema: 1;
  /**
   * Brief 229 (optional): 'v7' = the Tier 1 template v7 — the featured service tile + row list
   * (`services.featured` + `services.list` with thumbnails) and the office map band + the
   * `office.serviceAreas` panel. Absent on every other hub.
   */
  tier1?: 'v7';
  /** Brief 229 (Track E, optional): this page's Why Us cards over the shared record's. */
  whyItems?: Array<{ h3: string; body: string }>;
  /** Brief 229 (Track E, optional): this page's title renders without the automatic brand suffix. */
  seo?: HubSeo;
  /**
   * Brief 227 (optional, office pages): the city whose service pages this page links to (German
   * Village → 'columbus'). Every service link — cards, featured tile, list, the Why Us camera link —
   * must point at `/{serviceHub}/…`. Absent = this page's own `/{slug}/…` (every other hub).
   */
  serviceHub?: string;
  /** Brief 227 (optional): breadcrumb above the hero eyebrow. */
  breadcrumb?: HubBreadcrumb;
  hero: {
    eyebrow: string;
    h1: string;
    sub: string;
    /** 'standard' = the shared van photo (edited on the shared record); otherwise this page's own photo. */
    photo: 'standard' | HubPhoto;
    crop: HubCrop;
    /** Brief 216: present only as 'full-bleed' (absent = 'split'). */
    layout?: HubHeroLayout;
    /** Brief 216: the full-bleed hero's video (kept only with layout 'full-bleed'). */
    video?: HubHeroVideo;
  };
  /** A trust item that renders empty (a rating token with no row behind it) is not shown (Brief 227). */
  trust: string[];
  services: {
    h2: string;
    intro: string;
    /** The card grid. Empty (and not required) when `featured` comes with a row `list`. */
    cards: HubCard[];
    /** Brief 227 (optional): one featured tile above the card grid — or above the row `list`, which then replaces the grid. */
    featured?: HubFeatured;
    /** Brief 229: a v7 row carries its card's photo as a thumbnail (`image`, absent on German Village). */
    list?: Array<{ title: string; href: string; desc: string; image?: HubImage }>;
    /** Brief 227 (optional): one link in place of the "Explore all our plumbing services" directory. */
    linkBar?: { label: string; href: string };
  };
  office: {
    eyebrow: string;
    h2: string;
    body: string;
    address: string;
    areasH3: string;
    /** `area` (Brief 216, optional): the community's `areaServed` name in the Plumber JSON-LD when it
     *  isn't "{label}, {ST}" (e.g. "Rogers Park, Chicago, IL"). */
    areas: Array<{ label: string; href: string; area?: string }>;
    more: string;
    /** Brief 216 (Track A2, optional): the office's Google Business Profile share link. When set, the
     *  hub emits its page-scoped Plumber JSON-LD (`sameAs` + `hasMap`). */
    gbpUrl?: string;
    /** The office name in that schema ("J. Blanton Plumbing - {schemaName}"); default = the city name. */
    schemaName?: string;
    /** The hub city's own `areaServed` entry; default = "{City}, {ST}". */
    schemaArea?: string;
    /** Brief 217 (C3, optional): the office map's search (`q`); default = `address`. */
    mapQuery?: string;
    /** Brief 217 (C3, optional): the Google Business Profile's listing id (CID, digits). When set the
     *  map pins that listing (`cid=`) — the reliable pin: a name + address search can miss it. */
    mapCid?: string;
    /** Brief 217 (C3, optional): the map iframe's title; default = the shared `patterns.mapTitle`. */
    mapTitle?: string;
    /** Brief 227 (optional): a license line on the office card (shown once on the page). */
    license?: string;
    /** Brief 227 (optional): the plain-text neighborhood panel, in place of the linked communities
     *  line (`areasH3` / `areas` / `more` are then not shown and not required). */
    neighborhoods?: HubNeighborhoods;
    /** Brief 229 (v7, optional): the service-areas panel; also the Plumber node's `areaServed`. */
    serviceAreas?: HubServiceAreas;
    /**
     * Brief 229 (optional): the office's Google listing number for its Plumber JSON-LD `telephone`
     * ("+1-708-240-3862") — schema only: every visible phone keeps rendering from Global Settings.
     */
    schemaTelephone?: string;
  };
  depth: { h2: string; intro: string; tiles: Array<{ title: string; body: string }> };
  /** The Why Us H2 (visible heading, per page — Brief 206 decision 3). */
  whyH2: string;
  reviews: {
    eyebrow: string;
    h2: string;
    intro: string;
    rating: string;
    ratingSub: string;
    items: [HubReview, HubReview, HubReview];
  };
  faq: { h2: string; items: Array<{ q: string; preview: string; a: string }> };
  ndc: string;
  final: { eyebrow: string; h2: string; body: string };
  /** Brief 227 (optional): this page's financing banner copy over the shared record's. */
  fin?: HubFinOverride;
  /** Brief 227 (optional): this page's No Drip Club box copy over the shared record's. */
  ndcBox?: HubNdcOverride;
  /**
   * Brief 221 (D1/D2, optional): token text → the text that field held before it was migrated to the
   * live-rating tokens. Rendered only while a token has no `office_ratings` row behind it. Absent on
   * every hub without tokens, so their stored shape is unchanged.
   */
  ratingFallbacks?: Record<string, string>;
}

/** What `CityHubView` renders: the stored content + the two derived identity fields. */
export interface CityHubRender extends CityHubStored {
  slug: string;
  /** The city registry name (never stored). */
  name: string;
  /** Brief 227: the registry name of `serviceHub` (office pages only; never stored). */
  serviceHubName?: string;
}

/** The sections every City Hub shares (`main_pages` row `city-hubs`). */
export interface CityHubShared {
  schema: 1;
  heroPillsLabel: string;
  heroPills: Array<{ label: string; href: string }>;
  badge24Label: string;
  trustLabel: string;
  servicesEyebrow: string;
  officeSchedule: string;
  depthEyebrow: string;
  fin: { eyebrow: string; h2: string; body: string; disclaimer: string; cta: string };
  why: { eyebrow: string; intro: string; items: Array<{ h3: string; body: string }>; image: HubImage };
  video: { eyebrow: string; h2: string; intro: string; title: string; youtubeId: string };
  /** The VideoObject fields; contentUrl / embedUrl are derived from `video.youtubeId`. */
  videoSchema: { name: string; description: string; thumbnailUrl: string; uploadDate: string; duration: string };
  reviewsProofLabel: string;
  verified: string;
  readOnGoogle: string;
  bbb: { href: string; alt: string; src: string; label: string };
  faqEyebrow: string;
  ndc: { eyebrow: string; h2: string; benefits: string[]; cta: string; href: string; mascot: HubImage };
  finalSchedule: string;
  stripeTitle: string;
  /** "Explore all our plumbing services": groups of city-service slugs (the href is `/{city}/{slug}`). */
  stripe: Array<{ group: string; items: Array<{ label: string; slug: string }> }>;
  /** The "Standard van photo" every hub without its own photo uses. */
  vanPhoto: HubPhoto;
  /** Small labels the view used to hard-code (Brief 206 §2.3). */
  labels: { learnMore: string; callNow: string; callNowPrefix: string; reviewStars: string; and: string; more: string };
  /** Patterns with `{city}` (and `{card}` / `{n}`), filled per page. */
  patterns: { cardAria: string; directoryAria: string; mapTitle: string; addressName: string; stripeCount: string };
}

export interface CityHubDraftContent {
  template: typeof CITY_HUB_TEMPLATE;
  hub: CityHubStored;
  metaTitle: string;
  metaDescription: string;
}

export interface CityHubSharedDraftContent {
  template: typeof CITY_HUB_SHARED_TEMPLATE;
  shared: CityHubShared;
}

const isRecord = (c: unknown): c is Record<string, unknown> => !!c && typeof c === 'object' && !Array.isArray(c);

export function isCityHubDraftContent(c: unknown): c is CityHubDraftContent {
  return isRecord(c) && c.template === CITY_HUB_TEMPLATE && isRecord(c.hub);
}

export function isCityHubSharedDraftContent(c: unknown): c is CityHubSharedDraftContent {
  return isRecord(c) && c.template === CITY_HUB_SHARED_TEMPLATE && isRecord(c.shared);
}

/** The page types a city version can carry (Brief 159 aliases of canonical 'city'). */
export const CITY_PAGE_TYPES = ['city', 'city-coverage', 'city-local', 'local-office-v2'] as const;
export const isCityPageType = (t: string) => (CITY_PAGE_TYPES as readonly string[]).includes(t);

/** `{city}` / `{card}` / `{n}` → values. */
export function fillPattern(pattern: string, vars: Record<string, string | number>): string {
  return pattern.replace(/\{(city|card|n)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/**
 * FAQ "short answer" auto-fill (Brief 206 decision 7): the first sentence of the answer; if that is
 * three words or fewer, the next sentence too. Links are reduced to their text.
 */
export function faqPreviewFromAnswer(answer: string): string {
  const text = answer.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '$1').trim();
  const sentences = splitSentences(text);
  if (sentences.length === 0) return text;
  const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
  if (words(sentences[0]) <= 3 && sentences.length > 1) return `${sentences[0]} ${sentences[1]}`;
  return sentences[0];
}

/** Abbreviations whose full stop never ends a sentence ("J. Blanton", "St. Charles", "Mt. Prospect"). */
const NOT_A_SENTENCE_END = /(?:^|\s)(?:[A-Z]|St|Mt|Ft|Dr|Mr|Mrs|Ms|No|vs|etc)\.$/;

/** Split into sentences at . ! ? followed by a space, never after an abbreviation. */
export function splitSentences(text: string): string[] {
  const out: string[] = [];
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch !== '.' && ch !== '!' && ch !== '?') continue;
    let j = i;
    while (j + 1 < text.length && /[.!?”"’)]/.test(text[j + 1])) j++;
    if (j + 1 < text.length && !/\s/.test(text[j + 1])) continue;
    const candidate = text.slice(start, j + 1).trim();
    if (ch === '.' && NOT_A_SENTENCE_END.test(text.slice(start, i + 1))) continue;
    if (candidate) out.push(candidate);
    start = j + 1;
    i = j;
  }
  const tail = text.slice(start).trim();
  if (tail) out.push(tail);
  return out;
}

/** Stored + identity → what the view renders. */
export function toRender(stored: CityHubStored, slug: string, name: string, serviceHubName?: string): CityHubRender {
  return { ...clone(stored), slug, name, ...(stored.serviceHub && serviceHubName ? { serviceHubName } : {}) };
}

// ── Brief 216 (Track A2): the page-scoped Plumber JSON-LD ─────────────────────────────────────────

/**
 * A Google Business Profile share link: maps.app.goo.gl or google.com/maps only. Brief 227 adds the
 * listing's public CID link (`https://www.google.com/maps?cid=<digits>`) — a listing without a share
 * link yet (German Village) is still named exactly; never an owner `business.google.com` link.
 */
export const GBP_URL_RE = /^https:\/\/(?:maps\.app\.goo\.gl\/[A-Za-z0-9_-]+|www\.google\.com\/maps\/[^\s"<>]+|www\.google\.com\/maps\?cid=\d{5,25})$/;
export const GBP_URL_MESSAGE = 'Use the office’s Google share link (https://maps.app.goo.gl/…, https://www.google.com/maps/… or https://www.google.com/maps?cid=…).';

/** "1603 Orrington Ave, #600-1085, Evanston, IL 60201" → its schema parts, or null when it isn't that shape. */
export function addressParts(address: string): { streetAddress: string; addressLocality: string; addressRegion: string; postalCode: string } | null {
  const m = address.trim().match(/^(.+),\s*([^,]+),\s*([A-Z]{2})\s+(\d{5}(?:-\d{4})?)$/);
  return m ? { streetAddress: m[1].trim(), addressLocality: m[2].trim(), addressRegion: m[3], postalCode: m[4] } : null;
}

const SITE = 'https://jblantonplumbing.com';

/**
 * The hub's Plumber node (Marketing 2026-10-21, decision 2), built from data in a FIXED key order — in
 * code, never round-tripped through JSONB. Null when the hub has no GBP link (every hub before its
 * Version 2) or its office address can't be split into schema parts.
 *
 * Brief 217 (one location per city page, Marketing 2026-10-22): this is the ONE office node on a City
 * Hub page and on each of its City Service V2 pages (same `@id`; the service page's Service `provider`
 * references it). No `geo`, no other offices — the footer's all-offices graph is off on both templates.
 *
 * Brief 218 (Track C): `parentOrganization` points at the ONE Organization (`organizationRef()`, the
 * Brief 188 `ORG_ID` the articles' publisher and the homepage graph share), and the homepage lists this
 * node's `@id` in its Organization `department` — never change the `@id`.
 */
export function hubPlumberJsonLd(
  hub: Pick<CityHubRender, 'slug' | 'name' | 'office'>,
  phoneDisplay: string,
  schemaPhone: (d: string) => string,
  /** Brief 221 (C1): the office's synced Google numbers, appended LAST; only when they are visible. */
  aggregateRating: AggregateRatingNode | null = null,
  /**
   * Brief 229: the Google listing number (`office.schemaTelephone`, "+1-708-240-3862") in place of the
   * site phone — schema only. The hub page always passes its own; a service page passes it only for a
   * pilot hub (src/app/[city]/[service]/page.tsx), so every other page's node is unchanged.
   */
  telephoneOverride?: string
) {
  const gbp = hub.office.gbpUrl;
  const a = addressParts(hub.office.address);
  if (!gbp || !a) return null;
  const st = a.addressRegion;
  return {
    '@context': 'https://schema.org',
    '@type': 'Plumber',
    '@id': `${SITE}/${hub.slug}#office`,
    name: `J. Blanton Plumbing - ${hub.office.schemaName || hub.name}`,
    parentOrganization: organizationRef(),
    url: `${SITE}/${hub.slug}`,
    sameAs: [gbp],
    hasMap: gbp,
    telephone: telephoneOverride || schemaPhone(phoneDisplay),
    address: { '@type': 'PostalAddress', ...a, addressCountry: 'US' },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    // Brief 227: an office page's neighborhood panel IS its service area ("German Village, Columbus, OH").
    // Brief 229: a v7 hub's service-areas panel is its service area (the hub city + every panel town).
    areaServed: hub.office.neighborhoods
      ? hub.office.neighborhoods.names.map((n) => `${n}, ${a.addressLocality}, ${st}`)
      : hub.office.serviceAreas
        ? [hub.office.schemaArea || `${hub.name}, ${st}`, ...hub.office.serviceAreas.towns.map((t) => `${t.label}, ${st}`)]
        : [hub.office.schemaArea || `${hub.name}, ${st}`, ...hub.office.areas.map((x) => x.area || `${x.label}, ${st}`)],
    ...(aggregateRating ? { aggregateRating } : {}),
  };
}

/**
 * Brief 221 (D1 + C1) — a hub as the page renders it: the live-rating tokens in the trust bar and the
 * reviews intro / rating card filled from `ctx` (or the pre-token fallback), and the office's
 * `aggregateRating` when — and only when — the office has a row AND the rendered rating card shows
 * exactly those numbers (visible = schema). A hub without tokens comes back as the SAME object.
 */
export function applyHubRatings<T extends CityHubStored>(hub: T, ctx: RatingTokenContext): { hub: T; aggregateRating: AggregateRatingNode | null } {
  const fb = hub.ratingFallbacks;
  const field = (t: string) => renderRatingField(t, ctx, fb);
  const trust = hub.trust.map(field);
  const reviews = { ...hub.reviews, intro: field(hub.reviews.intro), rating: field(hub.reviews.rating), ratingSub: field(hub.reviews.ratingSub) };
  const changed =
    trust.some((t, i) => t !== hub.trust[i]) ||
    reviews.intro !== hub.reviews.intro ||
    reviews.rating !== hub.reviews.rating ||
    reviews.ratingSub !== hub.reviews.ratingSub;
  const office = ctx.office;
  // The card's big number IS the rating, and the card's caption carries the count.
  const shown = !!office && reviews.rating.trim() === aggregateRatingJsonLd(office).ratingValue && ratingShownIn([reviews.rating, reviews.ratingSub], office);
  return { hub: changed ? { ...hub, trust, reviews } : hub, aggregateRating: shown && office ? aggregateRatingJsonLd(office) : null };
}

// ── Brief 216 (Track C3): the full-bleed hero's media ─────────────────────────────────────────────

/** Hero video / poster URLs: https on the project's CloudFront or S3 hosts only. */
export const HUB_MEDIA_URL_RE = /^https:\/\/(?:[a-z0-9-]+\.cloudfront\.net|[a-z0-9.-]+\.s3[.-][a-z0-9.-]*amazonaws\.com)\/[^\s"<>]+$/i;
export const HUB_MEDIA_MESSAGE = 'Use an https address on the site’s CloudFront or S3 storage (e.g. https://d1rplazj5a80fb.cloudfront.net/videos/…).';

/** T-024 — an office page (`serviceHub`, no service pages of its own) on the Tier 1 v7 layout: Worthington. */
export function isV7OfficePage(hub: { tier1?: string; serviceHub?: string }): boolean {
  return hub.tier1 === 'v7' && !!hub.serviceHub;
}

/**
 * Per-city fields a City Hub can't go live without (Brief 206 decision 4): every text, image, link and
 * list item except a review's Google link (null = no "Read on Google" line). Returns their paths.
 */
export function requiredEmptyFields(hub: CityHubStored, metaTitle: string, metaDescription: string): string[] {
  const out: string[] = [];
  const need = (path: string, v: unknown) => {
    if (typeof v !== 'string' || v.trim() === '') out.push(path);
  };
  need('metaTitle', metaTitle);
  need('metaDescription', metaDescription);
  need('hero.eyebrow', hub.hero?.eyebrow);
  need('hero.h1', hub.hero?.h1);
  need('hero.sub', hub.hero?.sub);
  if (hub.hero?.photo !== 'standard') {
    const p = hub.hero?.photo as HubPhoto | undefined;
    need('hero.photo.src', p?.src);
    need('hero.photo.mobile', p?.mobile);
    need('hero.photo.alt', p?.alt);
  }
  const list = (path: string, items: unknown) => {
    if (!Array.isArray(items) || items.length === 0) out.push(path);
    return Array.isArray(items) ? items : [];
  };
  list('trust', hub.trust).forEach((t, i) => need(`trust[${i}]`, t));
  need('services.h2', hub.services?.h2);
  need('services.intro', hub.services?.intro);
  // Brief 227: a featured tile is followed by EITHER its row list OR the card grid (German Village:
  // the featured tile + 6 cards); whichever is shown is required.
  const featured = hub.services?.featured;
  if (featured) {
    for (const k of ['eyebrow', 'title', 'href', 'intro', 'cta'] as const) need(`services.featured.${k}`, featured[k]);
    need('services.featured.image.src', featured.image?.src);
    need('services.featured.image.alt', featured.image?.alt);
  }
  if (featured && hub.services?.list) {
    list('services.list', hub.services.list).forEach((r: { title: string; href: string; desc: string }, i) => {
      need(`services.list[${i}].title`, r?.title);
      need(`services.list[${i}].href`, r?.href);
      need(`services.list[${i}].desc`, r?.desc);
    });
  } else {
    list('services.cards', hub.services?.cards).forEach((c: HubCard, i) => {
      need(`services.cards[${i}].title`, c?.title);
      need(`services.cards[${i}].href`, c?.href);
      need(`services.cards[${i}].desc`, c?.desc);
      need(`services.cards[${i}].image.src`, c?.image?.src);
      need(`services.cards[${i}].image.alt`, c?.image?.alt);
    });
  }
  if (hub.services?.linkBar) {
    need('services.linkBar.label', hub.services.linkBar.label);
    need('services.linkBar.href', hub.services.linkBar.href);
  }
  const panel = hub.office?.neighborhoods;
  const areasPanel = hub.office?.serviceAreas;
  for (const k of ['eyebrow', 'h2', 'body', 'address'] as const) need(`office.${k}`, hub.office?.[k]);
  if (areasPanel) {
    // Brief 229: the v7 service-areas panel replaces the linked communities line.
    for (const k of ['h3', 'closing', 'stateUrl', 'stateName'] as const) need(`office.serviceAreas.${k}`, areasPanel[k]);
    list('office.serviceAreas.towns', areasPanel.towns).forEach((t: { label: string }, i) => need(`office.serviceAreas.towns[${i}].label`, t?.label));
  } else if (panel) {
    // Brief 227: the plain-text panel replaces the linked communities line.
    for (const k of ['h3', 'closing', 'stateUrl', 'stateName'] as const) need(`office.neighborhoods.${k}`, panel[k]);
    list('office.neighborhoods.names', panel.names).forEach((n, i) => need(`office.neighborhoods.names[${i}]`, n));
  } else {
    for (const k of ['areasH3', 'more'] as const) need(`office.${k}`, hub.office?.[k]);
  }
  if (hub.office && 'license' in hub.office) need('office.license', hub.office.license);
  if (hub.breadcrumb) {
    need('breadcrumb.current', hub.breadcrumb.current);
    list('breadcrumb.trail', hub.breadcrumb.trail).forEach((s: { label: string; href: string }, i) => {
      need(`breadcrumb.trail[${i}].label`, s?.label);
      need(`breadcrumb.trail[${i}].href`, s?.href);
    });
  }
  if (hub.fin) for (const k of ['labelTop', 'labelValue', 'h2', 'h2Mobile', 'body'] as const) need(`fin.${k}`, hub.fin[k]);
  if (hub.ndcBox) {
    for (const k of ['eyebrow', 'eyebrowMobile', 'h2', 'cta'] as const) need(`ndcBox.${k}`, hub.ndcBox[k]);
    list('ndcBox.benefits', hub.ndcBox.benefits).forEach((b, i) => need(`ndcBox.benefits[${i}]`, b));
  }
  if (hub.hero?.layout === 'full-bleed' && hub.hero.video) {
    need('hero.video.src', hub.hero.video.src);
    need('hero.video.poster', hub.hero.video.poster);
  }
  if (!panel && !areasPanel) {
    list('office.areas', hub.office?.areas).forEach((a: { label: string; href: string }, i) => {
      need(`office.areas[${i}].label`, a?.label);
      need(`office.areas[${i}].href`, a?.href);
    });
  }
  need('depth.h2', hub.depth?.h2);
  need('depth.intro', hub.depth?.intro);
  list('depth.tiles', hub.depth?.tiles).forEach((t: { title: string; body: string }, i) => {
    need(`depth.tiles[${i}].title`, t?.title);
    need(`depth.tiles[${i}].body`, t?.body);
  });
  need('whyH2', hub.whyH2);
  // T-024: an office page on the v7 layout (Worthington) may go live before its Google profile has enough
  // reviews to show a rating: the view already hides an empty intro / rating card. Every other hub needs them.
  const ratingOptional = isV7OfficePage(hub) && !['intro', 'rating', 'ratingSub'].some((k) => (hub.reviews?.[k as 'intro'] ?? '').trim() !== '');
  for (const k of ratingOptional ? (['eyebrow', 'h2'] as const) : (['eyebrow', 'h2', 'intro', 'rating', 'ratingSub'] as const)) need(`reviews.${k}`, hub.reviews?.[k]);
  (hub.reviews?.items ?? []).forEach((r: HubReview, i: number) => {
    need(`reviews.items[${i}].name`, r?.name);
    need(`reviews.items[${i}].text`, r?.text);
  });
  if ((hub.reviews?.items ?? []).length !== 3) out.push('reviews.items (exactly 3)');
  need('faq.h2', hub.faq?.h2);
  list('faq.items', hub.faq?.items).forEach((f: { q: string; preview: string; a: string }, i) => {
    need(`faq.items[${i}].q`, f?.q);
    need(`faq.items[${i}].preview`, f?.preview);
    need(`faq.items[${i}].a`, f?.a);
  });
  need('ndc', hub.ndc);
  for (const k of ['eyebrow', 'h2', 'body'] as const) need(`final.${k}`, hub.final?.[k]);
  return out;
}

/**
 * The editor's starting point for a city switched to City Hub with nothing published yet (Brief 206
 * decision 4): per-city fields empty, the values common to every live hub pre-filled (§2.4).
 */
export function blankCityHub(name: string): CityHubStored {
  return {
    schema: 1,
    hero: { eyebrow: '24/7 Local Plumbers', h1: '', sub: '', photo: 'standard', crop: 'standard' },
    trust: ['Serving Chicagoland since 1993', 'Licensed & bonded in Illinois', '4.7 stars · 5,669+ Google reviews across all locations'],
    services: { h2: `Plumbing Services in ${name}`, intro: '', cards: [{ title: '', href: '', desc: '', image: { src: '', alt: '' } }] },
    office: { eyebrow: '', h2: `Our ${name} Office`, body: '', address: '', areasH3: `Communities We Serve Near ${name}`, areas: [{ label: '', href: '' }], more: '/locations/illinois' },
    depth: { h2: `What ${name} Homes Need From a Plumber`, intro: '', tiles: [{ title: '', body: '' }] },
    whyH2: `Why ${name} Homeowners Choose J. Blanton`,
    reviews: {
      eyebrow: 'What Our Customers Say',
      h2: `Real ${name} Reviews`,
      intro: '',
      rating: '',
      ratingSub: '',
      items: [{ name: '', url: null, text: '' }, { name: '', url: null, text: '' }, { name: '', url: null, text: '' }],
    },
    faq: { h2: `Plumbing Questions From ${name} Homeowners`, items: [{ q: '', preview: '', a: '' }] },
    ndc: '',
    final: {
      eyebrow: 'Ready When You Are',
      h2: `Your ${name} Plumber, Day or Night`,
      body: 'Small leaks and slow drains don’t fix themselves. Call us early, and we’ll keep a small problem from turning into a big one.',
    },
  };
}
