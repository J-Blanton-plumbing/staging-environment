import { sanitizeCmsInlineHtml, sanitizeCmsPlainText } from '@/lib/cms/sanitize';
import {
  MAX_TOC_LABELS,
  P2_MAX_REVIEWS,
  V2_COMPONENT_FIELDS,
  V2_MAX_CHECKLIST,
  V2_MAX_COMPONENTS,
  V2_MAX_COMPONENT_ITEMS,
  isSafeComponentUrl,
  normalizeArticleV2,
  slugifyComponentName,
  type ArticleV2Component,
  type ArticleV2Content,
  type V2MediaText,
} from '@/lib/cms/article-v2';
import {
  SA_MAX_BARS,
  SA_MAX_CHAPTERS,
  SA_MAX_MORE,
  SA_MAX_PHOTOS,
  SA_MAX_REVIEWS,
  SA_MAX_TAKEAWAYS,
  SA_MAX_TRANSCRIPT,
  SA_MAX_WHEN,
  normalizeSa,
  parseLocalDateTime,
  parseYouTubeId,
  type SaContent,
} from '@/lib/cms/straight-answers';

const plain = (s: string) => sanitizeCmsPlainText(s).trim();
/** A link target: http(s) or a site path ("/x", "/x#y"); anything else ''. Never "#". */
const safeUrl = (s: string) => {
  const u = plain(s);
  return isSafeComponentUrl(u) ? u : '';
};
const ARTICLE_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Brief 233 (Track D) — the Straight Answers fields, every leaf by declared type:
 *   short_answer → the inline subset (bold / italic / link); every other string → plain text;
 *   urls (category, CTA, photos, avatars) → http(s) or a site path, else '';
 *   video_id → a valid YouTube id or ''; upload_date → "YYYY-MM-DDTHH:MM[:SS]" or '';
 *   numbers → normalizeSa (whole seconds, 0–100 %); more → article slugs, deduped, ≤3.
 * Blank rows are dropped. Returns null when nothing at all is set (the key is then not stored).
 */
export function sanitizeSaContent(raw: unknown): SaContent | null {
  const s = normalizeSa(raw);
  const out: SaContent = {
    video_id: parseYouTubeId(plain(s.video_id)),
    upload_date: parseLocalDateTime(plain(s.upload_date)),
    duration: s.duration,
    badge: plain(s.badge),
    short_title: plain(s.short_title),
    category_label: plain(s.category_label),
    category_url: safeUrl(s.category_url),
    short_answer: sanitizeCmsInlineHtml(s.short_answer).trim(),
    data_source: plain(s.data_source),
    bars: s.bars.slice(0, SA_MAX_BARS).map((b) => ({ label: plain(b.label), pct: b.pct })).filter((b) => b.label),
    data_takeaways: s.data_takeaways.slice(0, SA_MAX_TAKEAWAYS).map(plain).filter(Boolean),
    chapters: s.chapters.slice(0, SA_MAX_CHAPTERS).map((c) => ({ t: c.t, label: plain(c.label) })).filter((c) => c.label),
    when_to_call: s.when_to_call.slice(0, SA_MAX_WHEN).map(plain).filter(Boolean),
    cta_heading: plain(s.cta_heading),
    cta_text: plain(s.cta_text),
    cta_button_label: plain(s.cta_button_label),
    cta_url: safeUrl(s.cta_url),
    job_text: plain(s.job_text),
    job_photos: s.job_photos.slice(0, SA_MAX_PHOTOS).map((p) => ({ url: safeUrl(p.url), alt: plain(p.alt) })).filter((p) => p.url),
    reviews: s.reviews
      .slice(0, SA_MAX_REVIEWS)
      .map((r) => ({ quote: plain(r.quote), author: plain(r.author), avatar: safeUrl(r.avatar) }))
      .filter((r) => r.quote),
    transcript: s.transcript.slice(0, SA_MAX_TRANSCRIPT).map((l) => ({ t: l.t, text: plain(l.text) })).filter((l) => l.text),
    more: Array.from(new Set(s.more.map(plain).filter((m) => ARTICLE_SLUG_RE.test(m)))).slice(0, SA_MAX_MORE),
  };
  const empty = Object.values(out).every((v) => (Array.isArray(v) ? v.length === 0 : !v));
  return empty ? null : out;
}

/**
 * Brief 233 — the optional keys of ArticleV2Content (Guide P2 + Straight Answers). Each key is
 * emitted ONLY when it carries something after sanitizing, so a V2 article that never used them
 * stores — and renders — exactly what it did before Brief 233.
 */
function sanitizeArticleExtras(v: ArticleV2Content): Partial<ArticleV2Content> {
  const out: Partial<ArticleV2Content> = {};
  const eyebrow = plain(v.eyebrow_detail ?? '');
  if (eyebrow) out.eyebrow_detail = eyebrow;
  const toc = (v.toc_labels ?? [])
    .slice(0, MAX_TOC_LABELS)
    .map((t) => ({ heading: plain(t.heading), label: plain(t.label) }))
    .filter((t) => t.heading && t.label);
  if (toc.length) out.toc_labels = toc;
  const reviews = (v.reviews ?? [])
    .slice(0, P2_MAX_REVIEWS)
    .map((r) => ({ quote: plain(r.quote), author: plain(r.author), stars: r.stars }))
    .filter((r) => r.quote);
  if (reviews.length) out.reviews = reviews;
  const sa = v.sa === undefined ? null : sanitizeSaContent(v.sa);
  if (sa) out.sa = sa;
  return out;
}

/**
 * Brief 201 (Track A) — the Image + text fields, by declared type:
 *   image_url                  → plain text, then http(s) or a site path, else ''
 *   image_width / image_height → whole numbers (normalizeMediaText), else 0
 *   image_alt, image_caption   → plain text
 *   image_side, text_style     → allow-list (normalizeMediaText)
 * The items go through the shared item path above (title plain, text inline).
 */
function sanitizeMediaText(m: V2MediaText): V2MediaText {
  const url = sanitizeCmsPlainText(m.image_url).trim();
  return {
    image_url: isSafeComponentUrl(url) ? url : '',
    image_width: m.image_width,
    image_height: m.image_height,
    image_alt: sanitizeCmsPlainText(m.image_alt).trim(),
    image_caption: sanitizeCmsPlainText(m.image_caption).trim(),
    image_side: m.image_side,
    text_style: m.text_style,
  };
}

/**
 * Brief 192 (Track B) — the content components, every string leaf by declared
 * type (hard rule 3; the Brief 168 lesson — arrays of objects are where a
 * per-key sanitizer silently misses a field):
 *   name                → slug ([a-z0-9-], ≤40), made unique (-2, -3…)
 *   title, checklist[], link_label, text (promises/services) → plain text
 *   text (cards, Image + text) → the inline subset (bold / italic / link)
 *   link_url            → http(s) or a site path, else the link is dropped
 *   media (Image + text, Brief 201) → sanitizeMediaText (above)
 * Fields a type does not use are cleared, so nothing hidden is ever stored.
 * Items with nothing in them are dropped; an empty component is KEPT (the editor
 * may still be filling it) and renders nothing.
 */
function sanitizeComponents(list: ArticleV2Component[]): ArticleV2Component[] {
  const taken = new Set<string>();
  return list.slice(0, V2_MAX_COMPONENTS).map((c) => {
    const f = V2_COMPONENT_FIELDS[c.type];
    let name = slugifyComponentName(sanitizeCmsPlainText(c.name)) || c.type;
    if (taken.has(name)) {
      let n = 2;
      while (taken.has(`${name}-${n}`)) n++;
      name = `${name}-${n}`;
    }
    taken.add(name);
    const items = c.items
      .slice(0, V2_MAX_COMPONENT_ITEMS)
      .map((i) => {
        const url = sanitizeCmsPlainText(i.link_url).trim();
        const label = sanitizeCmsPlainText(i.link_label).trim();
        const linkOk = f.link && !!label && isSafeComponentUrl(url);
        return {
          title: sanitizeCmsPlainText(i.title).trim(),
          text: (f.inlineText ? sanitizeCmsInlineHtml(i.text) : sanitizeCmsPlainText(i.text)).trim(),
          checklist: f.checklist
            ? i.checklist.slice(0, V2_MAX_CHECKLIST).map((x) => sanitizeCmsPlainText(x).trim()).filter(Boolean)
            : [],
          link_label: linkOk ? label : '',
          link_url: linkOk ? url : '',
        };
      })
      .filter((i) => i.title || i.text || i.checklist.length || i.link_label);
    if (c.media && c.type === 'media-text') return { name, type: c.type, items, media: sanitizeMediaText(c.media) };
    // T-002: the checklist's optional download button — label plain text, URL http(s) or a site
    // path; stored only when both are valid (nothing half-filled is kept).
    if (c.download && c.type === 'checklist') {
      const label = sanitizeCmsPlainText(c.download.label).trim();
      const url = sanitizeCmsPlainText(c.download.url).trim();
      if (label && isSafeComponentUrl(url)) return { name, type: c.type, items, download: { label, url } };
    }
    return { name, type: c.type, items };
  });
}

/**
 * Brief 190 (hard rule 4) — the ONE sanitizer for Article V2 content, applied
 * on every path that stores it (the version save in /api/cms/drafts and the
 * publish writer) and again at render. Every string leaf is covered, including
 * every string inside the two arrays (Brief 168's lesson: an array of objects is
 * where a per-key sanitizer silently misses a field).
 *
 * By declared type:
 *   plain text  dek, byline_name, image_alt, image_caption, takeaways[],
 *               service_area_label, faqs[].q     → sanitizeCmsPlainText
 *   limited     faqs[].a                         → sanitizeCmsInlineHtml (the inline
 *                                                   subset of the Brief 73 list)
 *   enum / slug office, service_area             → normalizeArticleV2 (allow-list)
 *   components  (Brief 192)                      → sanitizeComponents (above)
 *
 * Blank takeaways and blank FAQ rows (no question AND no answer) are dropped,
 * so a half-filled repeater can never render an empty bullet or an empty
 * <details>.
 */
export function sanitizeArticleV2Content(raw: unknown): ArticleV2Content {
  const v = normalizeArticleV2(raw);
  return {
    dek: sanitizeCmsPlainText(v.dek).trim(),
    byline_name: sanitizeCmsPlainText(v.byline_name).trim(),
    image_alt: sanitizeCmsPlainText(v.image_alt).trim(),
    image_caption: sanitizeCmsPlainText(v.image_caption).trim(),
    takeaways: v.takeaways.map((t) => sanitizeCmsPlainText(t).trim()).filter(Boolean),
    office: v.office,
    service_area: v.service_area,
    service_area_label: sanitizeCmsPlainText(v.service_area_label).trim(),
    faqs: v.faqs
      .map((f) => ({ q: sanitizeCmsPlainText(f.q).trim(), a: sanitizeCmsInlineHtml(f.a).trim() }))
      .filter((f) => f.q !== '' || f.a !== ''),
    components: sanitizeComponents(v.components),
    ...sanitizeArticleExtras(v),
  };
}
