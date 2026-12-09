'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import MetaSection from '@/components/admin/MetaSection';
import RichTextField from '@/components/admin/RichTextField';
import ImageUploaderField from '@/components/admin/ImageUploaderField';
import ArticleTermsField from '@/components/admin/ArticleTermsField';
import ArticleRelatedField from '@/components/admin/ArticleRelatedField';
import ArticleV2Fields from '@/components/admin/ArticleV2Fields';
import ArticleP2Fields from '@/components/admin/ArticleP2Fields';
import SaWatchFields from '@/components/admin/SaWatchFields';
import {
  ARTICLE_TEMPLATE_LABELS,
  ARTICLE_TEMPLATE_OPTIONS,
  DEFAULT_ARTICLE_TEMPLATE,
  EMPTY_ARTICLE_V2,
  OFFICE_MAP_MARKER,
  isArticleV2Object,
  isV2FamilyTemplate,
  normalizeArticleTemplate,
  normalizeArticleV2,
  parseArticleTemplate,
  type ArticleTemplate,
  type ArticleV2Content,
} from '@/lib/cms/article-v2';
import { EMPTY_TERM_SELECTION, normalizeRelatedSelection, normalizeTermSelection, type ArticleTermSelection } from '@/lib/cms/kh-taxonomy-types';
import PageAttributesSidebar from '@/components/admin/PageAttributesSidebar';
import { usePageAttributesOpen } from '@/components/admin/PageAttributesSidebar/usePageAttributesOpen';
import { useDraftVersions } from '@/components/admin/PageAttributesSidebar/useDraftVersions';
import { useVersionStatusControl } from '@/components/admin/PageAttributesSidebar/useVersionStatusControl';
import { formFromContent } from '@/lib/admin/formFromContent';
import { ADMIN_COLORS, ADMIN_SHADOWS } from '@/lib/admin/theme';
import { SITE } from '@/lib/site';

interface ArticleData {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  image: string;
  /** Brief 187: Topic + Location tags, as slugs. Replaces the legacy `categories`. */
  terms: ArticleTermSelection;
  /** Brief 188 (Track B2): hand-picked related articles, slugs in order (≤3). */
  related: string[];
  /** Brief 190: which template renders. Draftable — travels in the version content. */
  template: ArticleTemplate;
  /** Brief 190: the Article V2 fields. Kept while V1 is selected (hidden, never cleared). */
  v2: ArticleV2Content;
  status: string;
  metaTitle: string;
  metaDescription: string;
  updatedByName?: string;
  updatedAt?: string;
  createdByName?: string;
  createdAt?: string;
}

const EMPTY: ArticleData = {
  slug: '',
  title: '',
  excerpt: '',
  body: '',
  image: '',
  terms: EMPTY_TERM_SELECTION,
  related: [],
  template: DEFAULT_ARTICLE_TEMPLATE,
  v2: EMPTY_ARTICLE_V2,
  status: 'draft',
  metaTitle: '',
  metaDescription: '',
};

const LABEL: React.CSSProperties = {
  display: 'block',
  fontFamily: 'var(--font-nunito), system-ui, sans-serif',
  fontSize: '13px',
  fontWeight: 600,
  color: ADMIN_COLORS.onSurface,
  marginBottom: '0.25rem',
};

const INPUT: React.CSSProperties = {
  display: 'block',
  width: '100%',
  padding: '0.5rem',
  border: `1px solid ${ADMIN_COLORS.outlineVariant}66`,
  borderRadius: '0.5rem',
  fontFamily: 'var(--font-nunito), system-ui, sans-serif',
  fontSize: '0.9rem',
  color: ADMIN_COLORS.onSurface,
  background: ADMIN_COLORS.surfaceContainerLow,
  boxSizing: 'border-box',
};

const SECTION: React.CSSProperties = {
  background: ADMIN_COLORS.surfaceContainerLow,
  border: `1px solid ${ADMIN_COLORS.outlineVariant}33`,
  borderRadius: '1.5rem',
  padding: '1.5rem',
  marginBottom: '1.5rem',
  boxShadow: ADMIN_SHADOWS.elegant,
};
const SECTION_HEADING: React.CSSProperties = {
  fontFamily: 'var(--font-outfit), system-ui, sans-serif', color: ADMIN_COLORS.onSurface,
  fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em',
  margin: '0 0 1rem',
};


/**
 * Brief 190 (hard rule 5) — what the bottom button does, stated where it is
 * pressed. It writes the live row directly and, like it always has for tags,
 * skips everything that travels only through a version: tags, related
 * articles, the template and every Article V2 field.
 */
const SAVE_ARTICLE_HELP =
  'Save Article writes the title, hero image, excerpt, body and SEO fields straight to the live article. ' +
  'It does not save tags, related articles, the template or the Article V2 fields — for those, save a version ' +
  '(Save, top right) and publish it.';

/** Brief 190 (Track B): the body help shown while Article V2 is selected. */
const V2_BODY_HELP =
  `Article V2: each Heading 2 becomes a table-of-contents entry. Put a paragraph containing only ${OFFICE_MAP_MARKER} ` +
  'where the office map, directions and service-area list should appear — without it they appear after the body. ' +
  'Content components (below) appear where their marker, e.g. [[component:promises]], sits on a line of its own. ' +
  "{{phone}} becomes the article's phone (the Central Ohio phone for a Central Ohio office, else the main number). " +
  'A link to #schedule opens the booking popup. Quotes: in the HTML tab use ' +
  '<blockquote><p>“Quote”</p><p><img src="…" alt=""> <strong>Name</strong> Title</p></blockquote> — ' +
  'a last paragraph that starts with a photo is styled as the attribution.';

// ── Main page ─────────────────────────────────────────────────────────────────

export default function ArticleAdminPage() {
  const { slug } = useParams<{ slug: string }>();
  const [form, setForm] = useState<ArticleData>(EMPTY);
  const [loadStatus, setLoadStatus] = useState<'loading' | 'not-found' | 'error' | 'done'>('loading');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [saveMsg, setSaveMsg] = useState('');
  const [attrsOpen, setAttrsOpen] = usePageAttributesOpen();
  const dv = useDraftVersions('article', slug, () => ({
    title: form.title,
    excerpt: form.excerpt,
    body: form.body,
    image: form.image,
    // Brief 187: tags live in the VERSION's content, exactly like the body. They
    // reach `cms_article_terms` only when this version is published
    // (updateArticleCmsContent), so a tag change can never bypass draft →
    // publish. The legacy `categories` key is no longer written.
    terms: form.terms,
    // Brief 188: hand-picks follow the same draft → publish path as the tags.
    related: form.related,
    // Brief 190: the template and the V2 fields ride the same draft → publish
    // path (hard rule 5). Both are always sent, so a version saved while V1 is
    // selected still carries the V2 values — switching back loses nothing.
    template: form.template,
    v2: form.v2,
    // Brief 159 (Track A2): `status` is NO LONGER part of a version's content — it
    // is derived from which version is published and has exactly one writer.
    metaTitle: form.metaTitle,
    metaDescription: form.metaDescription,
  }), {
    // Brief 159 (Track C1): selecting a version in the sidebar loads THAT
    // version's stored content into this form. Without it the form kept whatever
    // was on screen, so every version appeared to hold the edit you had just made
    // to a different one — and the next Save wrote it there for real.
    //
    // Brief 187: a version saved BEFORE tags existed has no `terms` key. Loading
    // it keeps the tags already in the form (the live ones) instead of blanking
    // them, so saving or publishing an old version never silently strips an
    // article's tags.
    onLoadContent: (content) => setForm(f => ({
      ...f,
      ...formFromContent(EMPTY, content),
      slug: f.slug,
      terms: normalizeTermSelection((content as Record<string, unknown> | null)?.terms) ?? f.terms,
      // Brief 188: same rule for hand-picks — a pre-188 version keeps the live picks.
      related: normalizeRelatedSelection((content as Record<string, unknown> | null)?.related, f.slug) ?? f.related,
      // Brief 190: same rule for v2 — a version saved before Brief 190 has no v2
      // key, and loading it keeps the live values instead of blanking them.
      // Brief 233: NOT for the template — a version without one is a V1 version and
      // publishes as V1 (updateArticleCmsContent), so the picker shows Article.
      template:
        content && typeof content === 'object' && 'template' in (content as Record<string, unknown>)
          ? parseArticleTemplate((content as Record<string, unknown>).template) ?? f.template
          : DEFAULT_ARTICLE_TEMPLATE,
      v2: isArticleV2Object((content as Record<string, unknown> | null)?.v2)
        ? normalizeArticleV2((content as Record<string, unknown>).v2)
        : f.v2,
    })),
  });
  // Brief 159 (Track C3): the Status row's publish / unpublish wiring, incl. the
  // typed-slug confirmation for taking the article off the site.
  const statusCtl = useVersionStatusControl(dv, { path: `/knowledge-hub/${slug}` });

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/cms/article/${slug}`);
      if (res.status === 404) { setLoadStatus('not-found'); return; }
      if (!res.ok) { setLoadStatus('error'); return; }
      const data = await res.json();
      setForm({
        slug: data.slug ?? slug,
        title: data.title ?? '',
        excerpt: data.excerpt ?? '',
        body: typeof data.body === 'string' ? data.body : '',
        image: data.image ?? '',
        terms: normalizeTermSelection(data.terms) ?? EMPTY_TERM_SELECTION,
        related: normalizeRelatedSelection(data.related, data.slug ?? slug) ?? [],
        template: normalizeArticleTemplate(data.template),
        v2: normalizeArticleV2(data.v2),
        status: data.status ?? 'draft',
        metaTitle: data.meta_title ?? '',
        metaDescription: data.meta_description ?? '',
        updatedByName: data.updated_by_name ?? undefined,
        updatedAt: data.updated_at ?? undefined,
        createdByName: data.created_by_name ?? undefined,
        createdAt: data.created_at ?? undefined,
      });
      setLoadStatus('done');
    } catch {
      setLoadStatus('error');
    }
  }, [slug]);

  useEffect(() => { load(); }, [load]);

  // Brief 233: E2 and P2 edit the same V2 fields; P2 adds its own group, the watch page its own.
  const isV2 = isV2FamilyTemplate(form.template);
  const isP2 = form.template === 'article-p2';
  const isSa = form.template === 'sa-watch';

  function set<K extends keyof ArticleData>(field: K, value: ArticleData[K]) {
    setForm(prev => ({ ...prev, [field]: value }));
    setSaveStatus('idle');
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaveStatus('saving');
    setSaveMsg('');
    try {
      const res = await fetch(`/api/cms/article/${slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.title,
          excerpt: form.excerpt,
          body: form.body,
          image: form.image,
          metaTitle: form.metaTitle || null,
          metaDescription: form.metaDescription || null,
        }),
      });
      if (!res.ok) {
        const j = await res.json();
        throw new Error(j.error ?? 'Save failed');
      }
      setSaveStatus('saved');
      setSaveMsg('Saved');
    } catch (err: unknown) {
      setSaveStatus('error');
      setSaveMsg(err instanceof Error ? err.message : 'Save failed');
    }
  }

  if (loadStatus === 'loading') {
    return <div style={{ padding: '2rem', fontFamily: 'var(--font-nunito), system-ui, sans-serif', color: ADMIN_COLORS.onSurfaceVariant }}>Loading…</div>;
  }

  if (loadStatus === 'not-found') {
    return (
      <div style={{ padding: '2rem', fontFamily: 'var(--font-nunito), system-ui, sans-serif' }}>
        <p style={{ color: ADMIN_COLORS.error }}>Article &ldquo;{slug}&rdquo; not found in the database. Run the Brief 45 migration first.</p>
      </div>
    );
  }

  if (loadStatus === 'error') {
    return (
      <div style={{ padding: '2rem', fontFamily: 'var(--font-nunito), system-ui, sans-serif' }}>
        <p style={{ color: ADMIN_COLORS.error }}>Failed to load article. The cms_articles table may not exist — run the Brief 45 migration.</p>
      </div>
    );
  }

  return (
    // Fix 2: AdminPageHeader is outside the constrained wrapper so it spans full width
    <>
      <AdminPageHeader
        title={form.title || slug}
        pageAttributesOpen={attrsOpen}
        onTogglePageAttributes={() => setAttrsOpen(!attrsOpen)}
        draftVersions={{
          busy: dv.busy,
          notice: dv.notice,
          noticeIsError: dv.noticeIsError,
          onSave: dv.save,
          onPreview: dv.preview,
          onSaveAsNew: dv.saveAsNew,
          nextVersionName: dv.nextVersionName,
        }}
        compact
      />

      <div className={`admin-editor-content${attrsOpen ? ' attrs-open' : ''}`} style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
        <style>{`
          .admin-cta-btn { transition: box-shadow 0.2s ease, filter 0.2s ease; }
          .admin-cta-btn:hover { box-shadow: ${ADMIN_SHADOWS.glowCerulean}; filter: brightness(1.05); }
          .field { transition: box-shadow 0.15s ease, border-color 0.15s ease; }
          .field:focus { outline: none; border-color: ${ADMIN_COLORS.cerulean}; box-shadow: 0 0 0 2px ${ADMIN_COLORS.cerulean}66; }
          .admin-editor-content { transition: margin-right 0.2s ease; }
          @media (min-width: 768px) {
            .admin-editor-content.attrs-open { margin-right: 280px; }
          }
        `}</style>
        <form onSubmit={handleSave}>
          {/* Article Details */}
          <div style={SECTION}>
            <h3 style={SECTION_HEADING}>Article Details</h3>
            {/* Title */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={LABEL}>Title</label>
              <input
                className="field"
                type="text"
                value={form.title}
                onChange={e => set('title', e.target.value)}
                placeholder="Article title"
                style={INPUT}
              />
            </div>

            {/* Fix 1: Hero Image Uploader */}
            <ImageUploaderField label="Hero Image" value={form.image} onChange={url => set('image', url)} />

            {/* Brief 187 (B1): Topic + Location pickers (replaced CategoriesField) */}
            <ArticleTermsField value={form.terms} onChange={terms => set('terms', terms)} />

            {/* Brief 188 (B2): hand-picked related articles */}
            <ArticleRelatedField selfSlug={slug} value={form.related} onChange={related => set('related', related)} />

            {/* Fix 4: Excerpt as resizable textarea */}
            <div style={{ marginBottom: 0 }}>
              <label style={LABEL}>Excerpt</label>
              <textarea
                className="field"
                value={form.excerpt}
                onChange={e => set('excerpt', e.target.value)}
                placeholder="One or two sentences summarising the article"
                rows={3}
                style={{ ...INPUT, resize: 'vertical', minHeight: '80px', lineHeight: 1.5 }}
              />
            </div>
          </div>

          {/* Body with HTML / Preview toggle (shared RichTextField — Brief 77).
              Brief 233: hidden (kept) while the Straight Answers watch page is picked — it shows no body. */}
          <div style={isSa ? { display: 'none' } : SECTION}>
            <h3 style={SECTION_HEADING}>Body</h3>
            <RichTextField
              label="Body"
              value={form.body}
              onChange={v => set('body', v)}
              rows={16}
              help={isV2 ? V2_BODY_HELP : undefined}
            />
          </div>

          {/* Brief 190 (Track D): the Article V2 fields, in page order. Hidden — not
              cleared — while "Article" (V1) is the template. */}
          {isV2 && (
            <div style={SECTION}>
              <h3 style={SECTION_HEADING}>{ARTICLE_TEMPLATE_LABELS[form.template]}</h3>
              <ArticleV2Fields value={form.v2} onChange={v2 => set('v2', v2)} body={form.body} allowP2Only={isP2} />
            </div>
          )}

          {/* Brief 233 (Track E): the Guide (P2) extras — hidden, never cleared, under any other template. */}
          {isP2 && (
            <div style={SECTION}>
              <h3 style={SECTION_HEADING}>Guide (P2)</h3>
              <ArticleP2Fields value={form.v2} onChange={v2 => set('v2', v2)} body={form.body} />
            </div>
          )}

          {/* Brief 233 (Track D/E): the Straight Answers watch page — its fields, then its FAQs. */}
          {isSa && (
            <>
              <div style={SECTION}>
                <h3 style={SECTION_HEADING}>Straight Answers (watch page)</h3>
                <SaWatchFields title={form.title} value={form.v2} onChange={v2 => set('v2', v2)} />
              </div>
              <div style={SECTION}>
                <h3 style={SECTION_HEADING}>Questions callers ask us</h3>
                <ArticleV2Fields value={form.v2} onChange={v2 => set('v2', v2)} body={form.body} faqOnly />
              </div>
            </>
          )}

          {/* SEO — Status now lives exclusively in the Page Attributes sidebar (Brief 85 iter. 3) */}
          <div style={SECTION}>
            <h3 style={SECTION_HEADING}>SEO</h3>
            <MetaSection
              metaTitle={form.metaTitle}
              metaDescription={form.metaDescription}
              onMetaTitleChange={v => set('metaTitle', v)}
              onMetaDescriptionChange={v => set('metaDescription', v)}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1.5rem' }}>
            <button
              className="admin-cta-btn"
              type="submit"
              disabled={saveStatus === 'saving'}
              style={{
                background: ADMIN_COLORS.cerulean, border: 'none', borderRadius: '9999px',
                padding: '0.6rem 1.5rem', color: '#fff',
                fontFamily: 'var(--font-outfit), system-ui, sans-serif', fontWeight: 600, fontSize: '14px',
                cursor: saveStatus === 'saving' ? 'not-allowed' : 'pointer',
                opacity: saveStatus === 'saving' ? 0.7 : 1,
                boxShadow: ADMIN_SHADOWS.xl,
              }}
            >
              {saveStatus === 'saving' ? 'Saving…' : 'Save Article'}
            </button>
            <span style={{
              fontFamily: 'var(--font-nunito), system-ui, sans-serif', fontSize: '12px', lineHeight: 1.45,
              color: ADMIN_COLORS.onSurfaceVariant, maxWidth: '44rem',
            }}>
              {SAVE_ARTICLE_HELP}
            </span>
            {saveMsg && (
              <span style={{
                fontFamily: 'var(--font-nunito), system-ui, sans-serif',
                fontSize: '13px',
                color: saveStatus === 'error' ? ADMIN_COLORS.error : ADMIN_COLORS.success,
              }}>
                {saveMsg}
              </span>
            )}
          </div>
        </form>
      </div>

      {statusCtl.modal}


      <PageAttributesSidebar
        title={form.title}
        updatedAt={form.updatedAt}
        // Brief 190 (Track D): "Article" / "Article V2". Local form state — the
        // switch is stored in the version content, so it is draftable and takes
        // effect when a version is published (the No Drip Club pattern, Brief 141).
        template={{
          value: form.template,
          label: ARTICLE_TEMPLATE_LABELS[form.template],
          options: ARTICLE_TEMPLATE_OPTIONS,
          onChange: (next) => set('template', normalizeArticleTemplate(next)),
          note: 'Switching keeps every field — fields the chosen template does not use are hidden, not deleted. Takes effect when you save a version and publish it.',
        }}
        version={{
          activeId: dv.activeId,
          activeLabel: dv.activeLabel,
          versions: dv.versions,
          busy: dv.busy,
          currentUserId: dv.currentUserId,
          onSwitch: dv.switchTo,
          onPublish: dv.publish,
          onDelete: dv.remove,
          onSaveAsNew: dv.saveAsNew,
          nextVersionName: dv.nextVersionName,
        ...statusCtl.versionProps,
        }}
        slug={{ value: slug, editable: false, disabledNote: "This page's URL is fixed at creation and can't be changed here.", permalink: `${SITE.baseUrl}/knowledge-hub/${slug}` }}
        parent={{ label: 'None', editable: false }}
        open={attrsOpen}
        onClose={() => setAttrsOpen(false)}
      />
    </>
  );
}
