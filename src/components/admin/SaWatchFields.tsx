'use client';

import { useEffect, useState } from 'react';
import RichTextField from '@/components/admin/RichTextField';
import ImageUploaderField from '@/components/admin/ImageUploaderField';
import ArticlePicker, { type PickerArticle } from '@/components/admin/ArticlePicker';
import { FIELD, HELP, INPUT, LABEL, ListEditor, TextInput, WARN } from '@/components/admin/kh-admin-ui';
import {
  SA_MAX_BARS,
  SA_MAX_MORE,
  SA_MAX_PHOTOS,
  SA_MAX_REVIEWS,
  SA_MAX_TAKEAWAYS,
  SA_MAX_WHEN,
  formatClock,
  formatShortDate,
  normalizeSa,
  parseYouTubeId,
  saIsScheduled,
  saPublishProblems,
  toSeconds,
  type SaBar,
  type SaPhoto,
  type SaReview,
} from '@/lib/cms/straight-answers';
import type { ArticleV2Content } from '@/lib/cms/article-v2';

/**
 * Brief 233 (Track D/E) — the Straight Answers watch page fields, in page order (SA_Page_Spec §3).
 * Stored in the version's `v2.sa` (sanitized on save — sanitizeSaContent); hidden, never deleted, while
 * another template is picked. The FAQ list (section 12) is the shared V2 FAQ field, shown below this group.
 *
 * Times (duration, chapters, transcript) are typed as m:ss and stored as seconds. While a field is
 * being typed the raw text is kept, so "1:" is not rewritten under the cursor.
 */

type Raw = Record<string, unknown>;
const str = (v: unknown) => (typeof v === 'string' ? v : '');
const list = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
const clock = (v: unknown) => (typeof v === 'number' ? formatClock(v) : str(v));

/** "0:00 The question" lines ⇄ [{t, label}] — the format of YouTube's description chapters (Spec §6). */
function linesToTimed(text: string): { t: number; text: string }[] {
  return text
    .split(/\r?\n/)
    .map((l) => /^\s*(\d{1,2}:\d{2}(?::\d{2})?)\s*[-–—·]?\s*(.+?)\s*$/.exec(l))
    .filter((m): m is RegExpExecArray => !!m)
    .map((m) => ({ t: toSeconds(m[1]), text: m[2] }));
}
const timedToLines = (rows: { t: unknown; text: string }[]) => rows.map((r) => `${clock(r.t)} ${r.text}`).join('\n');

function TimedLines({
  id,
  label,
  rows,
  onChange,
  help,
  rowsHeight,
}: {
  id: string;
  label: string;
  rows: { t: unknown; text: string }[];
  onChange: (next: { t: number; text: string }[]) => void;
  help: React.ReactNode;
  rowsHeight: number;
}) {
  const incoming = timedToLines(rows);
  const [text, setText] = useState(incoming);
  // a version load (or any outside change) replaces what is typed; our own edits round-trip unchanged
  useEffect(() => {
    if (timedToLines(linesToTimed(text)) !== incoming) setText(incoming);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [incoming]);
  return (
    <div style={FIELD}>
      <label style={LABEL} htmlFor={id}>
        {label}
      </label>
      <textarea
        id={id}
        className="field"
        rows={rowsHeight}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onChange(linesToTimed(e.target.value));
        }}
        style={{ ...INPUT, resize: 'vertical', fontFamily: 'ui-monospace, Consolas, monospace', fontSize: '0.85rem', lineHeight: 1.5 }}
      />
      <p style={HELP}>{help}</p>
    </div>
  );
}

export default function SaWatchFields({
  title,
  value,
  onChange,
}: {
  title: string;
  value: ArticleV2Content;
  onChange: (next: ArticleV2Content) => void;
}) {
  const sa: Raw = value.sa && typeof value.sa === 'object' ? (value.sa as Raw) : {};
  const set = (patch: Raw) => onChange({ ...value, sa: { ...sa, ...patch } });
  const problems = saPublishProblems(title, normalizeSa(sa));
  const videoId = parseYouTubeId(str(sa.video_id));

  const [articles, setArticles] = useState<PickerArticle[]>([]);
  useEffect(() => {
    let cancelled = false;
    fetch('/api/cms/articles')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled) return;
        const rows: unknown[] = Array.isArray(data) ? data : Array.isArray(data?.articles) ? data.articles : [];
        setArticles(
          rows
            .filter((a): a is Raw => !!a && typeof a === 'object' && typeof (a as Raw).slug === 'string')
            .map((a) => ({ slug: str(a.slug), title: str(a.title) || str(a.slug), status: str(a.status) }))
        );
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);
  const more = list<string>(sa.more);

  return (
    <div>
      {problems.length > 0 && (
        <p style={WARN} role="status">
          Can&rsquo;t be published yet: {problems.join(' ')} (Saving a version is fine.)
        </p>
      )}

      {/* ── 3–4 Video + meta line ── */}
      <TextInput
        id="sa-video"
        label="YouTube video ID"
        value={str(sa.video_id)}
        onChange={(v) => set({ video_id: v })}
        placeholder="ylYH4Z9W-i4"
        help={videoId ? <>Video <code>{videoId}</code>. A pasted YouTube link works too.</> : 'The 11-character ID, or paste the YouTube link.'}
      />
      <TextInput
        id="sa-upload"
        type="datetime-local"
        label="YouTube upload date and time (Chicago)"
        value={str(sa.upload_date).slice(0, 16)}
        onChange={(v) => set({ upload_date: v })}
        help="The date and time the video went live on YouTube. Shown in the meta line; the schema adds Chicago’s offset (-06:00 November–March, -05:00 otherwise). A published page stays off the site (404, hub, topics, sitemap) until this time."
      />
      {saIsScheduled(str(sa.upload_date)) && (
        <p style={WARN} role="status">
          Scheduled: once published, this page goes live on {formatShortDate(str(sa.upload_date))} at{' '}
          {str(sa.upload_date).slice(11, 16)} Chicago time. Until then it is only visible here and in /review.
        </p>
      )}
      <TextInput id="sa-duration" label="Video length (m:ss)" value={clock(sa.duration)} onChange={(v) => set({ duration: v })} placeholder="1:34" />
      <TextInput
        id="sa-short-title"
        label="Short title (breadcrumb)"
        value={str(sa.short_title)}
        onChange={(v) => set({ short_title: v })}
        placeholder="Water Heater Leaking From the Bottom"
        help="The question without the question: the last breadcrumb item. Blank = the full title."
      />
      <TextInput id="sa-badge" label="Badge (optional)" value={str(sa.badge)} onChange={(v) => set({ badge: v })} placeholder="70+ calls in 6 weeks" />
      <TextInput
        id="sa-cat"
        label="Category label (meta line)"
        value={str(sa.category_label)}
        onChange={(v) => set({ category_label: v })}
        placeholder="Water Heaters"
        help="Blank = the article’s first secondary topic."
      />
      <TextInput
        id="sa-cat-url"
        label="Category link (optional)"
        value={str(sa.category_url)}
        onChange={(v) => set({ category_url: v })}
        placeholder="/knowledge-hub/topic/water-heaters"
        help="Blank = the secondary topic’s page, or /knowledge-hub#sa. Never “#”."
      />

      {/* ── 5 The short answer ── */}
      <div style={FIELD}>
        <RichTextField
          label="The short answer"
          value={str(sa.short_answer)}
          onChange={(v) => set({ short_answer: v })}
          rows={4}
          help="2 or 3 sentences (40 to 70 words). The first word answers: Yes / No / Not always / Usually. Bold, italic and links."
        />
      </div>

      {/* ── 6 What our data shows ── */}
      <TextInput
        id="sa-src"
        label="What our data shows — source line"
        value={str(sa.data_source)}
        onChange={(v) => set({ data_source: v })}
        placeholder="318 J. Blanton jobs where this problem came up, November 2025 to October 2026."
      />
      <ListEditor<SaBar>
        label={`Bars (up to ${SA_MAX_BARS})`}
        noun="bar"
        items={list<SaBar>(sa.bars)}
        max={SA_MAX_BARS}
        empty={() => ({ label: '', pct: 0 })}
        onChange={(bars) => set({ bars })}
        render={(b, setB, i) => (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 6rem', gap: '0.5rem' }}>
            <input aria-label={`Bar ${i + 1} label`} className="field" type="text" value={b.label} onChange={(e) => setB({ label: e.target.value })} style={INPUT} />
            <input aria-label={`Bar ${i + 1} percent`} className="field" type="number" min={0} max={100} value={b.pct} onChange={(e) => setB({ pct: Number(e.target.value) })} style={INPUT} />
          </div>
        )}
        help="Smallest to largest, or the video’s order. Percentages should add up to 100."
      />
      <ListEditor<string>
        label={`Data takeaways (up to ${SA_MAX_TAKEAWAYS})`}
        noun="takeaway"
        items={list<string>(sa.data_takeaways)}
        max={SA_MAX_TAKEAWAYS}
        empty={() => ''}
        onChange={(data_takeaways) => set({ data_takeaways })}
        render={(t, _s, i) => (
          <input
            aria-label={`Takeaway ${i + 1}`}
            className="field"
            type="text"
            value={t}
            onChange={(e) => set({ data_takeaways: list<string>(sa.data_takeaways).map((x, n) => (n === i ? e.target.value : x)) })}
            style={INPUT}
          />
        )}
      />

      {/* ── 7 In this video ── */}
      <TimedLines
        id="sa-chapters"
        label="In this video — chapters"
        rows={list<{ t: unknown; label: string }>(sa.chapters).map((c) => ({ t: c.t, text: str(c.label) }))}
        onChange={(rows) => set({ chapters: rows.map((r) => ({ t: r.t, label: r.text })) })}
        rowsHeight={7}
        help="One per line, as in the YouTube description: “0:00 The question”. 5 to 8; the first is 0:00. A click jumps the video to that time."
      />

      {/* ── 8 When to call ── */}
      <ListEditor<string>
        label={`When to call a plumber (up to ${SA_MAX_WHEN})`}
        noun="sign"
        items={list<string>(sa.when_to_call)}
        max={SA_MAX_WHEN}
        empty={() => ''}
        onChange={(when_to_call) => set({ when_to_call })}
        render={(t, _s, i) => (
          <input
            aria-label={`Sign ${i + 1}`}
            className="field"
            type="text"
            value={t}
            onChange={(e) => set({ when_to_call: list<string>(sa.when_to_call).map((x, n) => (n === i ? e.target.value : x)) })}
            style={INPUT}
          />
        )}
      />

      {/* ── 9 Service CTA ── */}
      <TextInput id="sa-cta-h" label="Service CTA — heading" value={str(sa.cta_heading)} onChange={(v) => set({ cta_heading: v })} placeholder="Need help with a leaking water heater?" />
      <TextInput id="sa-cta-t" label="Service CTA — sentence" value={str(sa.cta_text)} onChange={(v) => set({ cta_text: v })} />
      <TextInput id="sa-cta-l" label="Service button label" value={str(sa.cta_button_label)} onChange={(v) => set({ cta_button_label: v })} placeholder="Water heater repair" />
      <TextInput
        id="sa-cta-u"
        label="Service button link"
        value={str(sa.cta_url)}
        onChange={(v) => set({ cta_url: v })}
        placeholder="/water-heater-repair"
        help="The phone button is always there (the site’s tracked number). Without a link the service button is not shown."
      />

      {/* ── 10 A real job ── */}
      <div style={FIELD}>
        <label style={LABEL} htmlFor="sa-job">
          A real job from our team — text
        </label>
        <textarea id="sa-job" className="field" rows={3} value={str(sa.job_text)} onChange={(e) => set({ job_text: e.target.value })} style={{ ...INPUT, resize: 'vertical' }} />
        <p style={HELP}>Month and year, and what was done. No job number, customer name or address.</p>
      </div>
      <ListEditor<SaPhoto>
        label={`Job photos (up to ${SA_MAX_PHOTOS}; the first is the large one)`}
        noun="photo"
        items={list<SaPhoto>(sa.job_photos)}
        max={SA_MAX_PHOTOS}
        empty={() => ({ url: '', alt: '' })}
        onChange={(job_photos) => set({ job_photos })}
        render={(p, setP, i) => (
          <>
            <ImageUploaderField label="Photo" value={p.url} onChange={(url) => setP({ url })} />
            <input aria-label={`Photo ${i + 1} alt text`} placeholder="Alt text" className="field" type="text" value={p.alt} onChange={(e) => setP({ alt: e.target.value })} style={INPUT} />
          </>
        )}
      />

      {/* ── 11 Reviews ── */}
      <ListEditor<SaReview>
        label={`What homeowners say (up to ${SA_MAX_REVIEWS})`}
        noun="review"
        items={list<SaReview>(sa.reviews)}
        max={SA_MAX_REVIEWS}
        empty={() => ({ quote: '', author: '', avatar: '' })}
        onChange={(reviews) => set({ reviews })}
        render={(r, setR, i) => (
          <>
            <label style={LABEL} htmlFor={`sa-rv-${i}`}>
              Quote (without quote marks)
            </label>
            <textarea id={`sa-rv-${i}`} className="field" rows={3} value={r.quote} onChange={(e) => setR({ quote: e.target.value })} style={{ ...INPUT, resize: 'vertical', marginBottom: '0.6rem' }} />
            <input aria-label={`Review ${i + 1} attribution`} placeholder="Carolyn A. · Ravenswood · Apr 2026" className="field" type="text" value={r.author} onChange={(e) => setR({ author: e.target.value })} style={{ ...INPUT, marginBottom: '0.6rem' }} />
            <ImageUploaderField label="Avatar (optional)" value={r.avatar} onChange={(avatar) => setR({ avatar })} />
          </>
        )}
        help="2 or 3 reviews of the same service. No review schema is emitted (decided)."
      />

      {/* ── 13 Transcript ── */}
      <TimedLines
        id="sa-transcript"
        label="Transcript (the final voice-over)"
        rows={list<{ t: unknown; text: string }>(sa.transcript).map((l) => ({ t: l.t, text: str(l.text) }))}
        onChange={(rows) => set({ transcript: rows })}
        rowsHeight={10}
        help="One line per caption: “0:03 My water heater is leaking…”. Shown closed under “Read the transcript”, and present in the page HTML."
      />

      {/* ── 14 More Straight Answers ── */}
      <div style={FIELD}>
        <label style={LABEL}>More Straight Answers (up to {SA_MAX_MORE})</label>
        {Array.from({ length: SA_MAX_MORE }, (_, i) => (
          <ArticlePicker
            key={i}
            value={more[i] ?? ''}
            articles={articles}
            onChange={(slug) => {
              const next = [...more];
              next[i] = slug;
              set({ more: next.filter(Boolean) });
            }}
            placeholder={`Watch page ${i + 1} — search by title…`}
          />
        ))}
        <p style={HELP}>
          Other Straight Answers watch pages, preferably the same category. A card shows only while that page is published as a
          watch page. The two related articles below them come from the article&rsquo;s related picks and tags.
        </p>
      </div>
    </div>
  );
}
