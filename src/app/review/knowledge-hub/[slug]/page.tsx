import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import ArticleV2Template from '@/components/kh/ArticleV2Template';
import EditorialArticleTemplate from '@/components/kh/EditorialArticleTemplate';
import SaWatchTemplate from '@/components/kh/sa/SaWatchTemplate';
import { getSaCards } from '@/lib/cms/kh-straight-answers';
import { normalizeSa } from '@/lib/cms/straight-answers';
import { getArticleForReview } from '@/lib/cms/article-review';
import { getArticleTermsDisplay, getRelatedArticles } from '@/lib/cms/kh-taxonomy';
import { articleCrumbs, saWatchCrumbs } from '@/lib/cms/kh-crumbs';
import { getGlobalSettingsCached, getRegionalPhonesCached } from '@/lib/cms/global-settings';
import { normalizeArticleTemplate } from '@/lib/cms/article-v2';
import { sanitizeArticleV2Content } from '@/lib/cms/article-v2-sanitize';
import { pageTitle } from '@/lib/seo';
import '../../../knowledge-hub/[slug]/article.css';

/**
 * Brief 195 — /review/knowledge-hub/[slug]: an UNPUBLISHED Knowledge Hub article
 * for managers without CMS logins.
 *
 * Access: Basic Auth in src/middleware.ts (any /review path), never a CMS
 * session. Not indexable: `X-Robots-Tag: noindex, nofollow` + `Cache-Control:
 * private, no-store` (next.config.mjs), the robots meta below, no canonical
 * (the root layout skips /review), no JSON-LD (`schema={false}`), no sitemap,
 * no analytics or WhatConverts (both mounts skip /review).
 *
 * Renders through the REAL Article V2 template — the same component and the same
 * sanitizers as /knowledge-hub/[slug] — so what managers read is what Publish
 * produces. Only V2 articles are reviewable here; anything else is a 404.
 * Brief 233: so are the three V2-family designs — In the Community (E2), Guide (P2) and the Straight
 * Answers watch page — each through its real template, with no JSON-LD.
 *
 *   published  → 308 to /knowledge-hub/[slug]
 *   missing    → 404
 *   otherwise  → the latest saved version (src/lib/cms/article-review.ts)
 */
export const dynamic = 'force-dynamic';

const BANNER = 'Review copy, not published. Do not share this link outside J. Blanton.';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const robots = { index: false, follow: false };
  const review = await getArticleForReview(slug);
  if (review.kind !== 'unpublished') return { robots };
  const { article } = review;
  return {
    title: pageTitle(article.metaTitle) || article.title,
    description: article.metaDescription || article.excerpt,
    robots,
  };
}

export default async function ReviewArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const review = await getArticleForReview(slug);
  if (review.kind === 'missing') notFound();
  if (review.kind === 'published') permanentRedirect(`/knowledge-hub/${review.slug}`);
  const { article } = review;
  const template = normalizeArticleTemplate(article.template);
  if (template === 'article') notFound();

  const [terms, related, settings, regionalPhones] = await Promise.all([
    getArticleTermsDisplay(article.id),
    getRelatedArticles(article.id),
    getGlobalSettingsCached(),
    getRegionalPhonesCached(),
  ]);

  return (
    <>
      {/* Fixed pill at the bottom, not a top bar: a top bar sits over the site's
          fixed header. Raised above the V2 mobile call bar (≤980px, ~76px tall). */}
      <style>{`.jbp-review-banner{position:fixed;left:0;right:0;margin:0 auto;width:fit-content;bottom:16px;z-index:60;max-width:calc(100% - 32px);box-sizing:border-box;display:flex;align-items:center;gap:.6rem;background:#0A1B2E;color:#F9F3EC;padding:.55rem 1rem;border-radius:999px;box-shadow:0 6px 20px rgba(10,27,46,.3);font:600 13px/1.35 var(--font-nunito),Nunito,sans-serif}.jbp-review-banner b{background:#BC0E0E;color:#F9F3EC;padding:.1rem .5rem;border-radius:3px;font-weight:800;letter-spacing:.04em}@media (max-width:980px){.jbp-review-banner{bottom:92px;border-radius:12px}}`}</style>
      <div role="note" className="jbp-review-banner">
        <b>REVIEW</b>
        <span>{BANNER}</span>
      </div>
      {template === 'article-v2' ? (
        <ArticleV2Template
          article={{ slug: article.slug, title: article.title, image: article.image, body: article.body }}
          v2={sanitizeArticleV2Content(article.v2)}
          terms={terms}
          related={related}
          crumbs={articleCrumbs(article, terms.primary, terms.secondary)}
          settings={settings}
          regionalPhones={regionalPhones}
          schema={false}
        />
      ) : (
        <Brief233Review template={template} article={article} terms={terms} related={related} settings={settings} regionalPhones={regionalPhones} />
      )}
    </>
  );
}

/**
 * Brief 233 — the review copy of an E2 / P2 / Straight Answers draft. An unpublished article has no
 * publish dates (its byline shows none) and no JSON-LD here. The call pill / bar of these designs
 * also sits at the bottom edge, so the REVIEW pill moves above it on every width.
 */
async function Brief233Review({
  template,
  article,
  terms,
  related,
  settings,
  regionalPhones,
}: {
  template: 'article-e2' | 'article-p2' | 'sa-watch';
  article: { slug: string; title: string; image: string; body: string; excerpt: string; metaDescription: string; v2: unknown };
  terms: Awaited<ReturnType<typeof getArticleTermsDisplay>>;
  related: Awaited<ReturnType<typeof getRelatedArticles>>;
  settings: Awaited<ReturnType<typeof getGlobalSettingsCached>>;
  regionalPhones: Awaited<ReturnType<typeof getRegionalPhonesCached>>;
}) {
  const v2 = sanitizeArticleV2Content(article.v2);
  const lift = <style>{`.jbp-review-banner{bottom:92px}`}</style>;
  if (template === 'sa-watch') {
    const sa = normalizeSa(v2.sa);
    const more = await getSaCards(sa.more, article.slug);
    return (
      <>
        {lift}
        <SaWatchTemplate
          article={{ slug: article.slug, title: article.title, description: article.metaDescription || article.excerpt }}
          sa={sa}
          v2={v2}
          terms={terms}
          crumbs={saWatchCrumbs(article, sa.short_title)}
          more={more}
          related={related.slice(0, 2)}
          settings={settings}
          regionalPhones={regionalPhones}
          schema={false}
        />
      </>
    );
  }
  return (
    <>
      {lift}
      <EditorialArticleTemplate
        variant={template === 'article-p2' ? 'p2' : 'e2'}
        article={{ slug: article.slug, title: article.title, image: article.image, body: article.body, excerpt: article.excerpt }}
        v2={v2}
        terms={terms}
        related={related}
        crumbs={articleCrumbs(article, terms.primary, terms.secondary)}
        settings={settings}
        regionalPhones={regionalPhones}
        dates={{ published: null, modified: null }}
        schema={false}
      />
    </>
  );
}
