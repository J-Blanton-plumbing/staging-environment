/**
 * Brief 233 (Track D) — the Straight Answers watch page's fields, stored in the article's
 * `v2.sa` (version content → `cms_articles.v2` on Publish, the Brief 190 contract).
 *
 * Client-safe (no DB, no sanitizer): the editor, the sanitizer (article-v2-sanitize.ts), the
 * page and the JSON-LD builder share this one shape. Sections follow SA_Page_Spec.md §3; every
 * string is plain text except `short_answer` (the inline subset: bold/italic/link) — the
 * template renders structured fields only, the body allow-list is untouched.
 */

export interface SaBar {
  label: string;
  /** 0–100, whole number. */
  pct: number;
}
export interface SaChapter {
  /** Seconds from the start. */
  t: number;
  label: string;
}
export interface SaTranscriptLine {
  t: number;
  text: string;
}
export interface SaPhoto {
  url: string;
  alt: string;
}
export interface SaReview {
  quote: string;
  /** The attribution line, e.g. "Carolyn A. · Ravenswood · Apr 2026". */
  author: string;
  /** Optional avatar image URL (Spec §3 row 11). Blank = none. */
  avatar: string;
}

export interface SaContent {
  /** YouTube video id (11 chars). Required to publish. */
  video_id: string;
  /** YouTube publish time, Chicago local, "YYYY-MM-DDTHH:MM". Required to publish. */
  upload_date: string;
  /** Video length in seconds. */
  duration: number;
  /** The red-band badge, e.g. "70+ calls in 6 weeks". Blank = none. */
  badge: string;
  /** The breadcrumb's last item and the More Straight Answers card title source (Spec §3 row 1). */
  short_title: string;
  /** The meta line's category link. Blank URL → /knowledge-hub#sa (never "#"). */
  category_label: string;
  category_url: string;
  /** "The short answer" — inline rich text (bold/italic/link). */
  short_answer: string;
  /** "What our data shows". */
  data_source: string;
  bars: SaBar[];
  data_takeaways: string[];
  /** "In this video". */
  chapters: SaChapter[];
  /** "When to call a plumber". */
  when_to_call: string[];
  /** The service CTA (Spec §3 row 9). Button hidden while the URL is blank. */
  cta_heading: string;
  cta_text: string;
  cta_button_label: string;
  cta_url: string;
  /** "A real job from our team". */
  job_text: string;
  job_photos: SaPhoto[];
  /** "What homeowners say" (2–3). */
  reviews: SaReview[];
  /** "Read the transcript". */
  transcript: SaTranscriptLine[];
  /** "More Straight Answers": slugs of other watch pages (≤3). A card renders only for a published one. */
  more: string[];
}

export const SA_MAX_BARS = 8;
export const SA_MAX_TAKEAWAYS = 3;
export const SA_MAX_CHAPTERS = 12;
export const SA_MAX_WHEN = 8;
export const SA_MAX_PHOTOS = 3;
export const SA_MAX_REVIEWS = 3;
export const SA_MAX_TRANSCRIPT = 200;
export const SA_MAX_MORE = 3;
/** The meta line's category link when none is set (Brief 233: links are never "#"). */
export const SA_DEFAULT_CATEGORY_URL = '/knowledge-hub#sa';

export const EMPTY_SA: SaContent = {
  video_id: '',
  upload_date: '',
  duration: 0,
  badge: '',
  short_title: '',
  category_label: '',
  category_url: '',
  short_answer: '',
  data_source: '',
  bars: [],
  data_takeaways: [],
  chapters: [],
  when_to_call: [],
  cta_heading: '',
  cta_text: '',
  cta_button_label: '',
  cta_url: '',
  job_text: '',
  job_photos: [],
  reviews: [],
  transcript: [],
  more: [],
};

const str = (v: unknown): string => (typeof v === 'string' ? v : '');
const obj = (v: unknown): Record<string, unknown> =>
  v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
const list = (v: unknown): Record<string, unknown>[] =>
  Array.isArray(v) ? v.filter((x): x is Record<string, unknown> => !!x && typeof x === 'object') : [];
const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);

/** Whole seconds ≥ 0 (a number, "94", or "1:34"); anything else 0. */
export function toSeconds(raw: unknown): number {
  if (typeof raw === 'number') return Number.isFinite(raw) && raw >= 0 ? Math.floor(raw) : 0;
  if (typeof raw !== 'string') return 0;
  const s = raw.trim();
  if (/^\d+$/.test(s)) return Number(s);
  const m = /^(?:(\d+):)?(\d{1,2}):(\d{2})$/.exec(s);
  if (!m) return 0;
  return Number(m[1] ?? 0) * 3600 + Number(m[2]) * 60 + Number(m[3]);
}

/** 94 → "1:34"; 3725 → "1:02:05". */
export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

/** 94 → "PT1M34S" (ISO 8601, Spec §5). */
export function isoDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return `PT${h ? `${h}H` : ''}${m || h ? `${m}M` : ''}${ss}S`;
}

/** A YouTube id: exactly 11 of [A-Za-z0-9_-]. Accepts a pasted watch/share/embed URL too. */
export function parseYouTubeId(raw: string): string {
  const s = raw.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  const m = /(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})(?:[?&#/]|$)/.exec(s);
  return m ? m[1] : '';
}

/** "YYYY-MM-DDTHH:MM" or "YYYY-MM-DDTHH:MM:SS"; '' if not that shape. */
export function parseLocalDateTime(raw: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?$/.exec(raw.trim());
  if (!m) return '';
  const [, y, mo, d, h, mi, s] = m;
  const n = [y, mo, d, h, mi].map(Number);
  if (n[1] < 1 || n[1] > 12 || n[2] < 1 || n[2] > 31 || n[3] > 23 || n[4] > 59) return '';
  // SA T-001: a real calendar day only (no Feb 30) — the release filter casts this text in SQL,
  // and an impossible date there would fail the whole query.
  if (new Date(Date.UTC(n[0], n[1] - 1, n[2])).getUTCDate() !== n[2]) return '';
  if (s && Number(s) > 59) return '';
  return `${y}-${mo}-${d}T${h}:${mi}${s ? `:${s}` : ''}`;
}

/**
 * SA T-001 — the instant a watch page goes public: its `upload_date` (Chicago local) as a Date.
 * null when unset or malformed.
 */
export function saReleaseInstant(local: string): Date | null {
  const iso = uploadDateIso(local);
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** SA T-001 — true while a watch page's release time is still ahead (the admin's "Scheduled" note). */
export function saIsScheduled(local: string, now: Date = new Date()): boolean {
  const at = saReleaseInstant(local);
  return !!at && at.getTime() > now.getTime();
}

/**
 * SA T-001 — publication by date. A published watch page stays OFF every public view (its URL 404s;
 * the hub's #sa, More Straight Answers, topic/area lists and counts, /api/articles and the sitemap
 * leave it out) until its `v2.sa.upload_date` (Chicago local time) has passed. No deploy at release
 * time: every one of those views is force-dynamic, so the page shows on the first request after it.
 *
 * SQL over `cms_articles <alias>`. Anything that is not a watch page passes. A watch page whose date
 * is missing or malformed counts as NOT released (fails closed; publishing already requires a valid
 * date). The CASE keeps Postgres from casting text that does not have the shape.
 */
export function saReleasedSql(alias = 'a'): string {
  const date = `(to_jsonb(${alias}) -> 'v2' -> 'sa' ->> 'upload_date')`;
  return `(to_jsonb(${alias}) ->> 'template' IS DISTINCT FROM 'sa-watch' OR CASE
    WHEN ${date} ~ '^\\d{4}-\\d{2}-\\d{2}[T ]\\d{2}:\\d{2}(:\\d{2})?$'
      THEN (replace(${date}, 'T', ' ')::timestamp AT TIME ZONE 'America/Chicago') <= now()
    ELSE false
  END)`;
}

/** The release instant in SQL (timestamptz), NULL for anything that is not a dated watch page. For the sitemap's lastmod. */
export function saReleaseAtSql(alias = 'a'): string {
  const date = `(to_jsonb(${alias}) -> 'v2' -> 'sa' ->> 'upload_date')`;
  return `CASE
    WHEN to_jsonb(${alias}) ->> 'template' = 'sa-watch' AND ${date} ~ '^\\d{4}-\\d{2}-\\d{2}[T ]\\d{2}:\\d{2}(:\\d{2})?$'
      THEN replace(${date}, 'T', ' ')::timestamp AT TIME ZONE 'America/Chicago'
  END`;
}

/**
 * Chicago's UTC offset at a Chicago local time: -05:00 during US daylight time (second Sunday of
 * March 2:00 → first Sunday of November 2:00), else -06:00. Fixes the prototype's -08:00 (Spec §5).
 */
export function chicagoOffset(local: string): '-05:00' | '-06:00' {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2})/.exec(local);
  if (!m) return '-06:00';
  const [y, mo, d, h] = [Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4])];
  const nthSunday = (month: number, n: number) => {
    const first = new Date(Date.UTC(y, month - 1, 1)).getUTCDay();
    return 1 + ((7 - first) % 7) + (n - 1) * 7;
  };
  const start = nthSunday(3, 2);
  const end = nthSunday(11, 1);
  const key = mo * 10000 + d * 100 + h;
  return key >= 3 * 10000 + start * 100 + 2 && key < 11 * 10000 + end * 100 + 2 ? '-05:00' : '-06:00';
}

/** The schema's uploadDate: local time + Chicago offset, seconds always present. '' when unset. */
export function uploadDateIso(local: string): string {
  const v = parseLocalDateTime(local);
  if (!v) return '';
  return `${v.length === 16 ? `${v}:00` : v}${chicagoOffset(v)}`;
}

/** "Dec 9, 2026" for the meta line (the prototype's format). */
export function formatShortDate(local: string): string {
  const v = parseLocalDateTime(local);
  if (!v) return '';
  const [y, mo, d] = v.slice(0, 10).split('-').map(Number);
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${MONTHS[mo - 1]} ${d}, ${y}`;
}

export function youTubeThumbnail(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
}

/** Shape any stored value into a full SaContent. Does NOT sanitize. */
export function normalizeSa(raw: unknown): SaContent {
  const r = obj(raw);
  const pct = (v: unknown) => {
    const n = typeof v === 'number' ? v : typeof v === 'string' ? Number(v.replace('%', '')) : NaN;
    return Number.isFinite(n) ? Math.min(100, Math.max(0, Math.round(n))) : 0;
  };
  return {
    video_id: str(r.video_id),
    upload_date: str(r.upload_date),
    duration: toSeconds(r.duration),
    badge: str(r.badge),
    short_title: str(r.short_title),
    category_label: str(r.category_label),
    category_url: str(r.category_url),
    short_answer: str(r.short_answer),
    data_source: str(r.data_source),
    bars: list(r.bars).map((b) => ({ label: str(b.label), pct: pct(b.pct) })),
    data_takeaways: strings(r.data_takeaways),
    chapters: list(r.chapters).map((c) => ({ t: toSeconds(c.t), label: str(c.label) })),
    when_to_call: strings(r.when_to_call),
    cta_heading: str(r.cta_heading),
    cta_text: str(r.cta_text),
    cta_button_label: str(r.cta_button_label),
    cta_url: str(r.cta_url),
    job_text: str(r.job_text),
    job_photos: list(r.job_photos).map((p) => ({ url: str(p.url), alt: str(p.alt) })),
    reviews: list(r.reviews).map((v) => ({ quote: str(v.quote), author: str(v.author), avatar: str(v.avatar) })),
    transcript: list(r.transcript).map((l) => ({ t: toSeconds(l.t), text: str(l.text) })),
    more: strings(r.more),
  };
}

/**
 * Brief 233 (Track D): a watch page cannot be PUBLISHED without its video id, its upload date
 * and its H1 (the article title). Returns the problems, [] when publishable. Shared by the
 * editor (inline warnings) and publishDraft (409 with these messages).
 */
export function saPublishProblems(title: string, sa: SaContent): string[] {
  const p: string[] = [];
  if (!title.trim()) p.push('The question (H1) is empty.');
  if (!parseYouTubeId(sa.video_id)) p.push('The YouTube video ID is missing or not valid.');
  if (!parseLocalDateTime(sa.upload_date)) p.push('The YouTube upload date and time is missing.');
  return p;
}
