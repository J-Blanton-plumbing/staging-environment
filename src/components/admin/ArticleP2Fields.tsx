'use client';

import { useMemo } from 'react';
import { HELP, INPUT, LABEL, FIELD, ListEditor, TextInput } from '@/components/admin/kh-admin-ui';
import { P2_MAX_REVIEWS, type ArticleReview, type ArticleV2Content } from '@/lib/cms/article-v2';

/**
 * Brief 233 (Track C/E) — the Guide (P2) field group: the eyebrow's detail, a short TOC label per body
 * H2, and up to 3 reviews. Stored in the version's `v2` (optional keys, emitted only when set), so
 * switching to another template hides them without deleting anything. The checklist component is in
 * the content components list (offered while P2 is picked).
 */

/** The body's H2 texts as the template sees them (an <h1> is demoted to an H2 there too). */
function bodyHeadings(html: string): string[] {
  const out: string[] = [];
  for (const m of Array.from(html.matchAll(/<h[12]\b[^>]*>([\s\S]*?)<\/h[12]>/gi))) {
    const text = m[1]
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&#39;|&#x27;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/\s+/g, ' ')
      .trim();
    if (text && !out.includes(text)) out.push(text);
  }
  return out;
}

export default function ArticleP2Fields({
  value,
  onChange,
  body,
}: {
  value: ArticleV2Content;
  onChange: (next: ArticleV2Content) => void;
  body: string;
}) {
  const headings = useMemo(() => bodyHeadings(body), [body]);
  const labels = new Map((value.toc_labels ?? []).map((t) => [t.heading, t.label]));
  const orphans = (value.toc_labels ?? []).filter((t) => t.label && !headings.includes(t.heading));

  function setLabel(heading: string, label: string) {
    const next = new Map(labels);
    if (label) next.set(heading, label);
    else next.delete(heading);
    onChange({ ...value, toc_labels: Array.from(next, ([h, l]) => ({ heading: h, label: l })) });
  }

  return (
    <div>
      <TextInput
        id="p2-eyebrow"
        label="Eyebrow detail"
        value={value.eyebrow_detail ?? ''}
        onChange={(v) => onChange({ ...value, eyebrow_detail: v })}
        placeholder="Winter prep"
        help={
          <>
            Shown above the title after the topic: &ldquo;Seasonal · Winter prep&rdquo;. The topic is Seasonal when the article
            carries it, otherwise its primary topic. Blank = the topic alone.
          </>
        }
      />

      <div style={FIELD}>
        <label style={LABEL}>Table of contents — short labels</label>
        {headings.length === 0 && <p style={HELP}>The body has no Heading 2 yet.</p>}
        {headings.map((h, i) => (
          <div key={h} style={{ marginBottom: '0.6rem' }}>
            <label style={{ ...LABEL, fontWeight: 400 }} htmlFor={`p2-toc-${i}`}>
              {h}
            </label>
            <input id={`p2-toc-${i}`} className="field" type="text" value={labels.get(h) ?? ''} placeholder={h} onChange={(e) => setLabel(h, e.target.value)} style={INPUT} />
          </div>
        ))}
        {orphans.length > 0 && (
          <p style={HELP}>
            {orphans.length} saved label{orphans.length > 1 ? 's' : ''} no longer match{orphans.length > 1 ? '' : 'es'} a heading in the body
            ({orphans.map((o) => `“${o.heading}”`).join(', ')}) and {orphans.length > 1 ? 'are' : 'is'} not shown.
          </p>
        )}
        <p style={HELP}>Blank = the full heading. The TOC never shortens a heading with &ldquo;…&rdquo;.</p>
      </div>

      <ListEditor<ArticleReview>
        label={`Reviews (up to ${P2_MAX_REVIEWS})`}
        noun="review"
        items={value.reviews ?? []}
        max={P2_MAX_REVIEWS}
        empty={() => ({ quote: '', author: '', stars: 5 })}
        onChange={(reviews) => onChange({ ...value, reviews })}
        render={(r, set, i) => (
          <>
            <label style={LABEL} htmlFor={`p2-rv-q-${i}`}>
              Quote (without quote marks)
            </label>
            <textarea id={`p2-rv-q-${i}`} className="field" rows={3} value={r.quote} onChange={(e) => set({ quote: e.target.value })} style={{ ...INPUT, resize: 'vertical', marginBottom: '0.6rem' }} />
            <label style={LABEL} htmlFor={`p2-rv-a-${i}`}>
              Attribution
            </label>
            <input id={`p2-rv-a-${i}`} className="field" type="text" value={r.author} placeholder="Heather S. · Ravenswood · Google review, Jan 2024" onChange={(e) => set({ author: e.target.value })} style={{ ...INPUT, marginBottom: '0.6rem' }} />
            <label style={LABEL} htmlFor={`p2-rv-s-${i}`}>
              Stars
            </label>
            <select id={`p2-rv-s-${i}`} className="field" value={r.stars} onChange={(e) => set({ stars: Number(e.target.value) })} style={{ ...INPUT, width: 'auto' }}>
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </>
        )}
        help={
          <>
            Shown as &ldquo;What homeowners say&rdquo; after the FAQ. Its rating line uses the live company Google numbers
            (updated daily from Mainline); without them the line is left out. No reviews = no section. No review schema is emitted.
          </>
        }
      />
    </div>
  );
}
