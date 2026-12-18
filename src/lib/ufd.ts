/**
 * UFD-01 — "Unclogs for Dogs" campaign (Marketing, Dec 2026).
 *
 * ONE place decides where the campaign bar and the Bathrooms card render. No other file hard-codes a city.
 *
 *   UFD_BANNER_ENABLED  — the master switch for the bar. Set it to `false` when the campaign ends: the bar
 *                         disappears from the home page, every Tier 1 city hub and the sewer hub in one edit.
 *   UFD_BATHROOMS_CARD_ENABLED — the "J. Blanton Bathrooms" card in the services grid (home + Tier 1 hubs).
 *                         Independent of the campaign, so ending the campaign does not remove the card.
 *
 * Scope = TIER 1: the city hubs that have their own office and Google Business Profile — the City Hub
 * clusters of `CITY_PAGE_BATCHES` plus the three City Pruning pilot hubs (`mokena-il`, `tinley-park-il`,
 * `skokie-il`, which render the Tier 1 "v7" layout). Tier 2 / Tier 3 pages, town pages and legacy city
 * templates never reach `CityHubView`, so they are untouched.
 */
import { CITY_PAGE_BATCH_CITIES } from '@/lib/city-batches';
import { PILOT_HUBS } from '@/lib/city-pruning/pilot-pages';

export const UFD_BANNER_ENABLED = true;
export const UFD_BATHROOMS_CARD_ENABLED = true;

const TIER1_HUB_SLUGS: ReadonlySet<string> = new Set([...CITY_PAGE_BATCH_CITIES, ...Object.keys(PILOT_HUBS)]);

/** Hubs that carry the bar but never the Bathrooms card (Marketing, UFD-01): the German Village office page. */
const BAR_ONLY_HUB_SLUGS: ReadonlySet<string> = new Set(['columbus-german-village-oh']);

/** True for a Tier 1 city hub (by the slug its page renders under). */
export function isTier1Hub(slug: string): boolean {
  return TIER1_HUB_SLUGS.has(slug);
}

/** The bar renders on every Tier 1 hub, v7 included (that layout shows ONLY the bar). */
export function ufdBarOnHub(slug: string): boolean {
  return UFD_BANNER_ENABLED && isTier1Hub(slug);
}

/** The Bathrooms card joins a Tier 1 hub's card grid — never the v7 layout (Mokena / Tinley Park / Skokie), which has no card grid, nor a bar-only hub. */
export function ufdBathCardOnHub(slug: string, v7: boolean): boolean {
  return UFD_BATHROOMS_CARD_ENABLED && isTier1Hub(slug) && !v7 && !BAR_ONLY_HUB_SLUGS.has(slug);
}
