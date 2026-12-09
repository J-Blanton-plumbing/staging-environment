import { hasRatingTokens, renderRatingField, type RatingTokenContext } from '@/lib/cms/tokens';
import type { SewerHubContent } from '@/lib/content/sewer-v2/hub';
import type { SewerSharedContent } from '@/lib/content/sewer-v2/types';

/**
 * Brief 232 (Fix 6) — the Sewer v2 cluster's star ratings are Brief 221 COMPANY tokens.
 *
 * Until Brief 232 the hub's trust stripe ("4.8 Stars in Google Reviews"), its review proof card
 * ("4.8" / "4.8 out of 5 stars") and the shared rail's trust list on the 9 service pages held a
 * hard-coded 4.8, while every other page showed the live company rating. These are top-level
 * (no-office) pages, so they take `{{company_rating}}` (Marketing 2026-12-09).
 *
 * The views render plain strings, so the route resolves the tokens BEFORE the view sees them.
 * A field with no token renders its stored text unchanged (so a row that still holds the old
 * literal renders exactly as before). A token with no `office_ratings` row behind it (DB down, the
 * company row never synced) renders the field's pre-token text from `SEWER_RATING_FALLBACKS` —
 * never a raw `{{…}}`, never an empty number.
 */
export const SEWER_RATING_FALLBACKS: Readonly<Record<string, string>> = {
  '{{company_rating}} Stars in Google Reviews': '4.8 Stars in Google Reviews',
  '{{company_rating}}': '4.8',
  '{{company_rating}} out of 5 stars': '4.8 out of 5 stars',
};

const field = (text: string, ctx: RatingTokenContext) => renderRatingField(text, ctx, SEWER_RATING_FALLBACKS);

/** The hub with its trust stripe and review proof resolved. Unchanged object when nothing has a token. */
export function resolveSewerHubRatings(hub: SewerHubContent, ctx: RatingTokenContext): SewerHubContent {
  const items = hub.trust.items;
  const r = hub.reviews;
  if (!items.some(hasRatingTokens) && !hasRatingTokens(r.rating) && !hasRatingTokens(r.ratingStarsLabel) && !hasRatingTokens(r.ratingSub)) {
    return hub;
  }
  return {
    ...hub,
    trust: { ...hub.trust, items: items.map((t) => field(t, ctx)) },
    reviews: {
      ...r,
      rating: field(r.rating, ctx),
      ratingStarsLabel: field(r.ratingStarsLabel, ctx),
      ratingSub: field(r.ratingSub, ctx),
    },
  };
}

/** The sewer-shared sections with the rail's trust list resolved. Unchanged object when nothing has a token. */
export function resolveSewerSharedRatings(shared: SewerSharedContent, ctx: RatingTokenContext): SewerSharedContent {
  const trust = shared.rail.trust;
  if (!trust.some((t) => hasRatingTokens(t.label))) return shared;
  return { ...shared, rail: { ...shared.rail, trust: trust.map((t) => ({ ...t, label: field(t.label, ctx) })) } };
}
