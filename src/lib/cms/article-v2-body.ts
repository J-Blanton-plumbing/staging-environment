import { sanitizeArticleBodyHtml } from '@/lib/cms/sanitize';
import { OFFICE_MAP_MARKER, type ArticleV2Component } from '@/lib/cms/article-v2';

/**
 * Brief 190 (Track B) — turns an article's stored body into what Article V2
 * renders: the TOC, the `<section>` per H2, and where the office-map block goes.
 * Pure (no DB, no React) so it can be exercised on fixtures.
 *
 * Order matters and is the safe one:
 *   1. `sanitizeArticleBodyHtml` — the shared Brief 73 allow-list plus simple
 *      tables (Brief 199; V1 renders without the tables). It strips every
 *      attribute but href/src/alt/…, so each heading reaches step 3 as a bare
 *      `<h2>`.
 *   2. `{{tokens}}` are resolved by the caller AFTER this, with escaping.
 *   3. Every `<h1>` in the body is demoted to `<h2>` (one H1 per page: the
 *      masthead's), then each `<h2>` gets an `id` built from its own text — the
 *      only attribute this module adds, and it is generated, never editor input.
 *   4. The body is cut at each top-level H2 into sections, and the FIRST paragraph that
 *      holds only `[[office-map]]` is cut out as the block's slot (any extra
 *      marker paragraphs are dropped, never shown as text).
 */

export interface V2TocItem {
  id: string;
  label: string;
}

export type V2BodyPart =
  | { kind: 'html'; html: string }
  | { kind: 'office-map' }
  /** Brief 192: a [[component:<name>]] slot. The template renders it, or nothing. */
  | { kind: 'component'; name: string };

export interface V2BodySection {
  /** The section's H2 id, or null for the introduction before the first H2. */
  headingId: string | null;
  parts: V2BodyPart[];
}

export interface V2Body {
  toc: V2TocItem[];
  sections: V2BodySection[];
  /** True when the body carried the marker (else the block goes after the body). */
  hasMarker: boolean;
  /** Visible words, for "N min read". */
  wordCount: number;
  /** Brief 233: body headings dropped because they only repeated the title (options.title). */
  droppedHeadings: string[];
}

/**
 * Brief 233 — options for the E2 / P2 templates. Every one is OFF by default, so Article V2's
 * call (no options) builds exactly what it did before.
 */
export interface V2BodyOptions {
  /**
   * E2/P2: a body heading (an <h1>, demoted to <h2> like V2, or an <h2>) whose text only repeats
   * this title is dropped — the masthead's H1 already says it. Compared case-, space- and
   * punctuation-insensitively; the body's OPENING heading also drops when it is the title's first
   * 4+ words (the WordPress pattern). Each drop is listed in `droppedHeadings`.
   */
  title?: string;
  /** P2: a short TOC label per H2 text (the TOC only; the heading itself is unchanged). */
  tocLabels?: ReadonlyMap<string, string>;
  /**
   * P2: each body table's <td>s get data-label="{its column's <th> text}" (the mobile stacked
   * cards). Added AFTER sanitizing — generated from the table's own header text, never editor input.
   */
  tableDataLabels?: boolean;
}

/** "The 5 Signs…" ≈ "the 5 signs" — for the title-repeat test only. */
function headingKey(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const escapeAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** P2: data-label on every <td>, from the header cell of its column (thead's first row; none → unchanged). */
function addTableDataLabels(html: string): string {
  return html.replace(/<table>([\s\S]*?)<\/table>/gi, (whole, inner: string) => {
    const head = /<thead>([\s\S]*?)<\/thead>/i.exec(inner);
    if (!head) return whole;
    const firstRow = /<tr>([\s\S]*?)<\/tr>/i.exec(head[1]);
    if (!firstRow) return whole;
    const labels = Array.from(firstRow[1].matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)).map((m) => htmlToText(m[1]));
    if (!labels.length) return whole;
    const cut = head.index + head[0].length;
    const rest = inner.slice(cut).replace(/<tr>([\s\S]*?)<\/tr>/gi, (_r, cells: string) => {
      let col = 0;
      const out = cells.replace(/<(td|th)\b([^>]*)>/gi, (m, tag: string, attrs: string) => {
        const label = labels[col++];
        return tag.toLowerCase() === 'td' && label ? `<td${attrs} data-label="${escapeAttr(label)}">` : m;
      });
      return `<tr>${out}</tr>`;
    });
    return `<table>${inner.slice(0, cut)}${rest}</table>`;
  });
}

/** Ids the template itself uses — a heading can never take one of them. */
const RESERVED_IDS = new Set(['content', 'toc', 'toc-label', 'kt', 'faq', 'related', 'callbar']);

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", '#x27': "'", nbsp: ' ' };

/** Tag-free, entity-decoded text of an HTML fragment. */
export function htmlToText(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(amp|lt|gt|quot|#39|#x27|nbsp);/g, (_, e: string) => ENTITIES[e] ?? '')
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/\s+/g, ' ')
    .trim();
}

export function countWords(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}

/**
 * The visible words of one placed content component, for "N min read" — shared
 * by ArticleV2Template and the hub's featured card (kh-featured.ts) so the two
 * never disagree. Brief 192 types: title + text + checklist + link label.
 * Brief 201 Image + text adds its caption (a body <figure>'s caption counts as
 * body text too). A component that renders nothing (no items; Image + text
 * with no image) counts 0, matching V2Block.
 */
export function componentWordCount(c: ArticleV2Component): number {
  if (c.items.length === 0 || (c.type === 'media-text' && !c.media?.image_url)) return 0;
  const items = c.items.reduce(
    (m, it) => m + countWords(it.title) + countWords(htmlToText(it.text)) + it.checklist.reduce((k, x) => k + countWords(x), 0) + countWords(it.link_label),
    0
  );
  return items + (c.type === 'media-text' ? countWords(c.media?.image_caption ?? '') : 0);
}

function slugify(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[“”"'’‘]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
    .replace(/-+$/g, '');
}

/**
 * A marker paragraph: [[office-map]] or (Brief 192) [[component:<name>]], alone
 * on its line. Group 1 is "office-map" or "component:<name>".
 */
const MARKER_RE = new RegExp(
  `<p>(?:\\s|&nbsp;)*\\[\\[(${OFFICE_MAP_MARKER.slice(2, -2)}|component:[^\\]\\s<]*)\\]\\](?:\\s|&nbsp;)*</p>`,
  'gi'
);

/**
 * Brief 192: any marker text left over (mixed into a sentence, or a malformed
 * one) is removed, so the page never shows raw [[...]] text. The admin warns.
 */
const STRAY_MARKER_RE = /\[\[(?:office-map|component:[^\]<]*)\]\]/gi;

const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

/**
 * Brief 233: where the body may be cut into sections — the `<h2 id="…">` openings
 * at the TOP level of the body. A WordPress body can nest its H2s inside a `<div>`
 * wrapper (posts 804, 807–809); cutting there leaves a fragment with an unclosed
 * `<div>` and the next one with a stray `</div>`, which the browser repairs
 * differently from React — the whole page then fails hydration and re-renders on
 * the client. A nested H2 stays inside its section (it keeps its id and its TOC
 * entry; the TOC finds headings by id). For a flat body — every Article V2 body —
 * the cuts are exactly the old `split(/(?=<h2 id=")/)`'s. The input is
 * sanitize-html output, so its tags are balanced.
 */
function topLevelH2Starts(html: string): number[] {
  const starts: number[] = [];
  let depth = 0;
  const re = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?(\/?)>/g;
  for (let m = re.exec(html); m; m = re.exec(html)) {
    const tag = m[2].toLowerCase();
    if (m[1]) {
      depth = Math.max(0, depth - 1);
      continue;
    }
    if (tag === 'h2' && depth === 0 && html.startsWith('<h2 id="', m.index)) starts.push(m.index);
    if (!m[3] && !VOID_TAGS.has(tag)) depth++;
  }
  return starts;
}

/**
 * @param rawBody the stored body HTML (unsanitized is fine — step 1 sanitizes)
 * @param resolveTokens applied to each HTML chunk after sanitizing (step 2)
 */
export function buildV2Body(
  rawBody: string,
  resolveTokens: (html: string) => string = (h) => h,
  options: V2BodyOptions = {}
): V2Body {
  let html = sanitizeArticleBodyHtml(rawBody);
  html = html.replace(/<h1>/gi, '<h2>').replace(/<\/h1>/gi, '</h2>');

  const droppedHeadings: string[] = [];
  if (options.title) {
    const titleKey = headingKey(options.title);
    html = html.replace(/<h2>([\s\S]*?)<\/h2>/gi, (m, inner: string, offset: number) => {
      const text = htmlToText(inner);
      const key = headingKey(text);
      // The OPENING heading (only markup before it) also drops when it is the title cut short:
      // WordPress posts open with an <h1> of the title's first words ("2025 Best Home Service
      // Companies of Northbrook" under "… — Chosen by J Blanton Plumbing."). 4+ whole words.
      const opening = htmlToText(html.slice(0, offset)).trim() === '';
      const shortened = opening && key.split(' ').length >= 4 && titleKey.startsWith(`${key} `);
      if (titleKey && (key === titleKey || shortened)) {
        droppedHeadings.push(text);
        return '';
      }
      return m;
    });
  }
  if (options.tableDataLabels) html = addTableDataLabels(html);

  const toc: V2TocItem[] = [];
  const used = new Set<string>();
  html = html.replace(/<h2>([\s\S]*?)<\/h2>/gi, (_m, inner: string) => {
    const label = htmlToText(inner);
    let id = slugify(label) || 'section';
    if (RESERVED_IDS.has(id)) id = `${id}-section`;
    let n = 2;
    const base = id;
    while (used.has(id)) id = `${base}-${n++}`;
    used.add(id);
    if (label) toc.push({ id, label: options.tocLabels?.get(label) || label });
    return `<h2 id="${id}">${inner}</h2>`;
  });

  const wordCount = countWords(htmlToText(html.replace(MARKER_RE, ' ').replace(STRAY_MARKER_RE, ' ')));

  // Cut at every top-level H2: chunk 0 is the introduction, each later chunk starts with its H2.
  const chunks: string[] = [];
  let prev = 0;
  for (const cut of topLevelH2Starts(html)) {
    chunks.push(html.slice(prev, cut));
    prev = cut;
  }
  chunks.push(html.slice(prev));
  let hasMarker = false;
  const placed = new Set<string>();
  const sections: V2BodySection[] = [];
  const htmlPart = (h: string) => {
    const clean = h.replace(STRAY_MARKER_RE, '');
    // a paragraph that held only a stray marker would leave an empty <p>
    const tidy = clean.replace(/<p>(?:\s|&nbsp;)*<\/p>/gi, '');
    return tidy.trim() ? ({ kind: 'html', html: resolveTokens(tidy) } as const) : null;
  };
  for (const chunk of chunks) {
    if (!chunk.trim()) continue;
    const idMatch = /^<h2 id="([^"]+)">/.exec(chunk);
    const parts: V2BodyPart[] = [];
    let last = 0;
    MARKER_RE.lastIndex = 0;
    for (let m = MARKER_RE.exec(chunk); m; m = MARKER_RE.exec(chunk)) {
      const before = htmlPart(chunk.slice(last, m.index));
      if (before) parts.push(before);
      const key = m[1].toLowerCase();
      if (key === 'office-map') {
        if (!hasMarker) {
          parts.push({ kind: 'office-map' });
          hasMarker = true;
        }
      } else if (!placed.has(key)) {
        // Each component renders once, at its FIRST marker; repeats show nothing.
        placed.add(key);
        parts.push({ kind: 'component', name: key.slice('component:'.length) });
      }
      last = m.index + m[0].length;
    }
    const rest = htmlPart(chunk.slice(last));
    if (rest) parts.push(rest);
    if (parts.length) sections.push({ headingId: idMatch ? idMatch[1] : null, parts });
  }

  return { toc, sections, hasMarker, wordCount, droppedHeadings };
}
