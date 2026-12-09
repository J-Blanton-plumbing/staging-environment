'use client';

import '@/app/knowledge-hub/[slug]/article-p2.css';

/**
 * Brief 233 — the ONE importer of article-p2.css. Renders nothing. Loaded with next/dynamic from
 * EditorialArticleClient, so the stylesheet is in an async chunk linked only when a P2 article
 * renders — never on V1 / V2 articles (gotcha 25; same pattern as ArticleV2Styles).
 */
export default function ArticleP2Styles() {
  return null;
}
