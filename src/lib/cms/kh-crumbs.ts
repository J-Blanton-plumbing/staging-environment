import { KH_TOPIC_SEASONAL, KH_TOPIC_STRAIGHT_ANSWERS, khAreaHref, khTopicHref } from '@/lib/cms/kh-taxonomy-types';

/**
 * Brief 188 (Track D) — the Knowledge Hub breadcrumb trails, pure so the
 * prebuild JSON-LD check (scripts/validate-jsonld.ts) builds the same trails
 * the pages render. The last crumb is the page itself; a paginated ?page=n
 * page uses the SAME trail (no "Page n" crumb). The hub has no visible trail.
 */
export interface KhCrumb {
  label: string;
  href: string;
}

const BASE: KhCrumb[] = [
  { label: 'Home', href: '/' },
  { label: 'Knowledge Hub', href: '/knowledge-hub' },
];

/**
 * Brief 233 (A3, Marketing decision 2) — which topic the article's crumb shows:
 * Seasonal when the article carries it (primary OR secondary), otherwise the
 * primary topic, exactly as before. Pure, so the prebuild JSON-LD check builds
 * the same trail.
 */
export function crumbTopic(
  primary: { slug: string; name: string } | null,
  secondary: readonly { slug: string; name: string }[] = []
): { slug: string; name: string } | null {
  if (primary?.slug === KH_TOPIC_SEASONAL) return primary;
  return secondary.find((t) => t.slug === KH_TOPIC_SEASONAL) ?? primary;
}

/**
 * Home › Knowledge Hub › {Topic} › {Article}, or without the topic. {Topic} is
 * the primary topic, or Seasonal when the article carries it (Brief 233 A3).
 * Without `secondary` (every pre-233 caller) the trail is exactly the old one.
 */
export function articleCrumbs(
  article: { slug: string; title: string },
  primary: { slug: string; name: string } | null,
  secondary: readonly { slug: string; name: string }[] = []
): KhCrumb[] {
  const topic = crumbTopic(primary, secondary);
  return [
    ...BASE,
    ...(topic ? [{ label: topic.name, href: khTopicHref(topic.slug) }] : []),
    { label: article.title, href: `/knowledge-hub/${article.slug}` },
  ];
}

/**
 *   topic        Home › Knowledge Hub › {Topic}
 *   area, city   Home › Knowledge Hub › {Region} › {City}
 *   area, region Home › Knowledge Hub › {Region}
 */
export function termCrumbs(term: {
  type: 'topic' | 'location';
  slug: string;
  name: string;
  parentSlug: string | null;
  parentName: string | null;
}): KhCrumb[] {
  if (term.type === 'topic') return [...BASE, { label: term.name, href: khTopicHref(term.slug) }];
  const region = term.parentSlug && term.parentName ? [{ label: term.parentName, href: khAreaHref(term.parentSlug) }] : [];
  return [...BASE, ...region, { label: term.name, href: khAreaHref(term.slug) }];
}

/** The Straight Answers topic's display name (its kh_terms row name, Brief 233 A2). */
export const SA_TOPIC_NAME = 'Straight Answers';

/**
 * Brief 233 (Track D, Marketing decision 3) — a Straight Answers watch page's trail:
 * Home › Knowledge Hub › Straight Answers › {short title}. The topic crumb is ALWAYS Straight
 * Answers (every watch page's primary topic), whatever its secondary topics; the last crumb is the
 * page's short title (SA_Page_Spec §3 row 1), falling back to the question. Pure, shared with
 * scripts/validate-jsonld.ts.
 */
export function saWatchCrumbs(article: { slug: string; title: string }, shortTitle: string): KhCrumb[] {
  return [
    ...BASE,
    { label: SA_TOPIC_NAME, href: khTopicHref(KH_TOPIC_STRAIGHT_ANSWERS) },
    { label: shortTitle.trim() || article.title, href: `/knowledge-hub/${article.slug}` },
  ];
}
