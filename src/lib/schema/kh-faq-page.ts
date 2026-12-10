import { htmlToText } from '@/lib/cms/article-v2-body';

/**
 * T-004 — the `FAQPage` node of a Knowledge Hub page that SHOWS an FAQ: the E2 / P2 article templates
 * and the Straight Answers watch page. Pure (no DB, no React), so `scripts/validate-jsonld.ts` runs it.
 *
 * Built from the SAME values the template renders, so schema and page cannot drift:
 *   • `q` — the visible question (the <summary> text), as stored;
 *   • `a` — the answer's RENDERED inline HTML (tokens already resolved, e.g. the phone number), reduced
 *           here to its visible words: tags dropped, entities decoded, whitespace collapsed.
 * A row counts only when the page shows both its question and its answer. No such row → null: a page
 * without a visible FAQ emits no FAQPage. One node per page, next to BlogPosting / VideoObject +
 * BreadcrumbList. V1 / V2 articles and `/review` previews never call this.
 */
export interface KhFaqPageNode {
  '@context': 'https://schema.org';
  '@type': 'FAQPage';
  mainEntity: Array<{
    '@type': 'Question';
    name: string;
    acceptedAnswer: { '@type': 'Answer'; text: string };
  }>;
}

export function khFaqPageJsonLd(faqs: ReadonlyArray<{ q: string; a: string }>): KhFaqPageNode | null {
  const mainEntity = faqs
    // inline tags (strong / em / a) vanish without leaving a space, so "<strong>word</strong>," reads "word," as on the page
    .map((f) => ({ name: f.q.replace(/\s+/g, ' ').trim(), text: htmlToText(f.a.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '')) }))
    .filter((f) => f.name && f.text)
    .map((f) => ({
      '@type': 'Question' as const,
      name: f.name,
      acceptedAnswer: { '@type': 'Answer' as const, text: f.text },
    }));
  if (mainEntity.length === 0) return null;
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity };
}

/** The node as a script body: `<` escaped so answer text can never close the script element. */
export function khFaqPageScript(node: KhFaqPageNode): string {
  return JSON.stringify(node).replace(/</g, '\\u003c');
}
