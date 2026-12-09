/**
 * Brief 232 — the CMS half of the Google Ads landing page fixes. Every change goes in as a NEW
 * PUBLISHED VERSION per page, labelled "Version N — Ads QC fixes (Brief 232)", through the same
 * createDraft → publishDraft path the editors use (the previous version stays in history, so
 * Marketing can roll back in /admin). Never a hand edit of a row.
 *
 *   A. Top-level service pages on the legacy template (`sub_service_pages`, no v2 content):
 *        Fix 2  the hero H1's stray trailing " Plumber" ("Home Repipe Specialists in Chicagoland
 *               Plumber" → "… in Chicagoland"). Only a heading that ends in " Plumber" AND names
 *               Chicagoland is touched — that is the WordPress import's defect, nothing else.
 *        Fix 1  any section image still pointing at the 21.7 MB manplumber.webp → the 1600px copy.
 *   B. Standalone pages (`main_pages`): Fix 1's image repoint (/j-blanton-is-hiring body image,
 *        /privacy-policy hero image).
 *   C. Legacy city service pages (`city_service_pages`, no v2 content):
 *        Fix 4  a media slot holding a YouTube video in a malformed form — the WordPress
 *               `vid_XXXXXXXXXXX`, a bare id, or a youtube.com URL — becomes
 *               https://www.youtube-nocookie.com/embed/XXXXXXXXXXX. (The renderer handles every one
 *               of those forms too, since this brief, so a value that comes back can't 404 again.)
 *        Fix 1  manplumber.webp in a media slot → the 1600px copy.
 *   D. The Sewer v2 hub row (`service_category_pages` 'sewer', which also holds the rail shared by
 *        the 9 sewer service pages):
 *        Fix 6  "4.8 Stars in Google Reviews" / "4.8" / "4.8 out of 5 stars" → the company rating
 *               token. SewerRoutes resolves it; with no rating row the page shows the old text
 *               (SEWER_RATING_FALLBACKS), never a raw token.
 *
 * Guards (Brief 186 — editor state is reported, exit 0):
 *   - only PUBLISHED rows a live template renders from; everything else is left alone and listed;
 *   - every field it replaces must still hold its pre-brief shape (or already the fixed value);
 *     anything else = edited in /admin since → that page is SKIPPED (NOT-APPLIED (edited in admin));
 *   - nothing to change → ALREADY-APPLIED, nothing written;
 *   - every published page is read back.
 *
 * POST-SWAP ONLY (deploy.sh): the Sewer tokens print raw on the build being replaced, and the old
 * build would render the embed URL as an <img>.
 *
 * `--sewer-changed-file <path>`: appends the 10 sewer paths when the hub was published, so the
 * SEWER V2 LIVE CHECK expects their markup to change this deploy.
 * `--only <section>`: A | B | C | D (testing).
 *
 *   npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/update-brief-232-ads-qc-fixes.ts          # dry run
 *   npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/update-brief-232-ads-qc-fixes.ts commit   # apply
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'fs';
import { dirname } from 'path';

if (!process.env.DATABASE_URL && existsSync('.env.local')) {
  const m = readFileSync('.env.local', 'utf8').match(/^DATABASE_URL=(.*)$/m);
  if (m) process.env.DATABASE_URL = m[1].trim();
}

/* eslint-disable import/first */
import pool from '../src/lib/db';
import { createDraft, publishDraft } from '../src/lib/cms/drafts';
import { assembleBlocks, normalizeBlocks, SUB_SERVICE_BLOCK_ORDER } from '../src/lib/cms/sub-service-blocks';
import { SUB_SERVICE_ROUTES } from '../src/lib/content/service-taxonomy';
import { SEWER_V2_SERVICE_SLUGS } from '../src/lib/content/sewer-v2/routes';
import { WH_V2_SERVICE_SLUGS } from '../src/lib/water-heater-v2-cms/model';
import { SEWER_V2_HUB_SLUG, SEWER_V2_TEMPLATE, type SewerHubStored, type SewerV2DraftContent } from '../src/lib/sewer-v2-cms/model';
import { MANPLUMBER_SRC } from '../src/lib/images/manplumber';
import { youtubeEmbedSrc } from '../src/lib/video/youtube-embed';
import { authorId } from './lib/city-pages-seed';
import { announceMode, resolveRunMode, verdict } from './lib/run-mode';

const SCRIPT = 'update-brief-232-ads-qc-fixes';
const argv = process.argv.slice(2);
const mode = resolveRunMode(SCRIPT, argv);
const argAfter = (flag: string) => {
  const i = argv.indexOf(flag);
  return i >= 0 ? argv[i + 1] : null;
};
const sewerChangedFile = argAfter('--sewer-changed-file');
const only = argAfter('--only');

const LABEL = 'Ads QC fixes (Brief 232)';

type Outcome = 'loaded' | 'already' | 'would-load' | 'edited' | 'not-applied' | 'failed';
interface Result {
  section: 'A' | 'B' | 'C' | 'D';
  path: string;
  outcome: Outcome;
  detail: string;
}

async function nextLabel(pageType: string, slug: string): Promise<string> {
  const n = Number((await pool.query<{ n: string }>(`SELECT count(*) AS n FROM page_drafts WHERE page_type = $1 AND page_slug = $2`, [pageType, slug])).rows[0].n) + 1;
  return `Version ${n} — ${LABEL}`;
}

// ── The fixes, as pure functions (so a dry run shows exactly what a commit writes) ───────────────

/** The OLD 21.7 MB file, at any host or path (never the new -1600 copy). */
const OLD_MANPLUMBER = /(?:^|\/)manplumber\.webp(?:$|[?#])/i;
const fixImage = (v: string): string => (OLD_MANPLUMBER.test(v) ? MANPLUMBER_SRC : v);

/** Fix 2: "… in Chicagoland Plumber" → "… in Chicagoland". Null = no stray suffix. */
const STRAY_PLUMBER = /^(.*\bChicagoland\b.*?)\s+Plumber\s*$/;
export function fixHeroHeading(v: string): string | null {
  const m = v.match(STRAY_PLUMBER);
  return m ? m[1].replace(/\s{2,}/g, ' ').trim() : null;
}

/** Fix 4: a malformed video value → the embed URL. Null = not a video, or already the embed URL. */
export function fixVideo(v: string): string | null {
  const embed = youtubeEmbedSrc(v);
  return embed && embed !== v.trim() ? embed : null;
}

// ── A. Top-level service pages (legacy template) ─────────────────────────────────────────────────

const LEGACY_SUB_SERVICE = SUB_SERVICE_ROUTES.filter(
  (s) => !(SEWER_V2_SERVICE_SLUGS as readonly string[]).includes(s) && !(WH_V2_SERVICE_SLUGS as readonly string[]).includes(s)
);

interface SubServiceRow {
  slug: string;
  status: string;
  v2: unknown;
  title: string | null;
  meta_title: string | null;
  meta_description: string | null;
  blocks: unknown;
  hero_heading: string | null;
  hero_intro: string | null;
  hero_image: string | null;
  intro_heading: string | null;
  intro_body: string | null;
  f_image: string | null;
  problems_heading: string | null;
  problems_items: unknown;
  ndc_title: string | null;
  ndc_body: string | null;
  cta_heading: string | null;
  cta_body: string | null;
  f3_image: string | null;
}

/** The page's blocks exactly as the reader renders them (stored, or synthesised from the columns). */
function liveBlocks(row: SubServiceRow) {
  const stored = normalizeBlocks(row.blocks);
  if (stored.length > 0) return stored;
  return assembleBlocks(
    {
      slug: row.slug,
      heroImage: row.hero_image,
      heroHeading: row.hero_heading,
      heroIntro: row.hero_intro,
      introHeading: row.intro_heading,
      introBody: row.intro_body,
      fImage: row.f_image,
      problemsHeading: row.problems_heading,
      problemsItems: Array.isArray(row.problems_items) ? (row.problems_items as string[]) : [],
      ndcTitle: row.ndc_title,
      ndcBody: row.ndc_body,
      ctaHeading: row.cta_heading,
      ctaBody: row.cta_body,
      f3Image: row.f3_image,
    } as Parameters<typeof assembleBlocks>[0],
    SUB_SERVICE_BLOCK_ORDER
  );
}

const IMAGE_KEYS = ['heroImage', 'fImage', 'f3Image'] as const;

async function subService(slug: string, by: number, apply: boolean): Promise<Result> {
  const path = `/${slug}`;
  const row = (await pool.query<SubServiceRow>(`SELECT *, v2_content AS v2 FROM sub_service_pages WHERE slug = $1`, [slug])).rows[0];
  if (!row || row.status !== 'published' || row.v2) {
    return { section: 'A', path, outcome: 'not-applied', detail: row ? `not rendered by the legacy template (${row.status}${row.v2 ? ', v2 content' : ''}) — left alone` : 'no row — left alone' };
  }
  const blocks = JSON.parse(JSON.stringify(liveBlocks(row))) as ReturnType<typeof liveBlocks>;
  const changes: string[] = [];
  for (const b of blocks) {
    const d = (b.data ?? {}) as Record<string, unknown>;
    if (b.type === 'hero' && typeof d.heroHeading === 'string') {
      const fixed = fixHeroHeading(d.heroHeading);
      if (fixed !== null) {
        changes.push(`H1 "${d.heroHeading}" → "${fixed}"`);
        d.heroHeading = fixed;
      }
    }
    for (const k of IMAGE_KEYS) {
      if (typeof d[k] === 'string' && fixImage(d[k] as string) !== d[k]) {
        changes.push(`${b.type}.${k} "${d[k]}" → "${MANPLUMBER_SRC}"`);
        d[k] = MANPLUMBER_SRC;
      }
    }
  }
  if (!changes.length) return { section: 'A', path, outcome: 'already', detail: 'nothing to fix' };
  if (!apply) return { section: 'A', path, outcome: 'would-load', detail: `would publish: ${changes.join('; ')}` };
  // The editor's own payload shape (src/app/admin/sub-service/[slug]/page.tsx, Brief 159 baseline).
  const content = { title: row.title, metaTitle: row.meta_title, metaDescription: row.meta_description, blocks };
  const id = (await createDraft({ pageType: 'sub-service', pageSlug: slug, label: await nextLabel('sub-service', slug), content, createdBy: by })).id;
  await publishDraft(id, by);
  const after = (await pool.query<SubServiceRow>(`SELECT * FROM sub_service_pages WHERE slug = $1`, [slug])).rows[0];
  const hero = normalizeBlocks(after?.blocks).find((b) => b.type === 'hero');
  const heading = String((hero?.data as Record<string, unknown> | undefined)?.heroHeading ?? '');
  const stillBad = fixHeroHeading(heading) !== null || JSON.stringify(after?.blocks ?? '').match(OLD_MANPLUMBER);
  if (!hero || stillBad) return { section: 'A', path, outcome: 'failed', detail: `published version #${id} but the live row does not read back fixed` };
  return { section: 'A', path, outcome: 'loaded', detail: `published version #${id}: ${changes.join('; ')}` };
}

// ── B. Standalone pages (main_pages) ─────────────────────────────────────────────────────────────

async function mainPage(slug: string, by: number, apply: boolean): Promise<Result> {
  const path = `/${slug}`;
  const row = (await pool.query<{ status: string; content: Record<string, unknown> | null; mt: string | null; md: string | null }>(
    `SELECT status, content, meta_title AS mt, meta_description AS md FROM main_pages WHERE slug = $1`,
    [slug]
  )).rows[0];
  if (!row || !row.content || row.status !== 'published') return { section: 'B', path, outcome: 'not-applied', detail: `no published row (${row ? row.status : 'no row'}) — left alone` };
  const content: Record<string, unknown> = { ...row.content };
  const changes: string[] = [];
  for (const [k, v] of Object.entries(content)) {
    if (typeof v === 'string' && fixImage(v) !== v) {
      changes.push(`${k} "${v}" → "${MANPLUMBER_SRC}"`);
      content[k] = MANPLUMBER_SRC;
    }
  }
  if (!changes.length) return { section: 'B', path, outcome: 'already', detail: 'nothing to fix' };
  if (!apply) return { section: 'B', path, outcome: 'would-load', detail: `would publish: ${changes.join('; ')}` };
  // The main-page editors' payload: the content blob plus its two SEO columns (updateMainPage).
  const id = (await createDraft({ pageType: 'main', pageSlug: slug, label: await nextLabel('main', slug), content: { ...content, meta_title: row.mt, meta_description: row.md }, createdBy: by })).id;
  await publishDraft(id, by);
  const after = (await pool.query<{ content: unknown }>(`SELECT content FROM main_pages WHERE slug = $1`, [slug])).rows[0]?.content;
  if (!after || OLD_MANPLUMBER.test(JSON.stringify(after).replace(/\\\//g, '/')) || !JSON.stringify(after).includes(MANPLUMBER_SRC)) {
    return { section: 'B', path, outcome: 'failed', detail: `published version #${id} but the live row does not read back repointed` };
  }
  return { section: 'B', path, outcome: 'loaded', detail: `published version #${id}: ${changes.join('; ')}` };
}

// ── C. Legacy city service pages ─────────────────────────────────────────────────────────────────

interface CityServiceRow {
  city_slug: string;
  service_slug: string;
  service_intro_heading: string | null;
  service_intro_paragraphs: unknown;
  service_intro_image: string | null;
  secondary_heading: string | null;
  secondary_paragraphs: unknown;
  secondary_image: string | null;
  faqs: unknown;
  meta_title: string | null;
  meta_description: string | null;
  parent_slug: string | null;
}

const fixMedia = (v: string | null): string | null => {
  if (!v) return null;
  const video = fixVideo(v);
  if (video) return video;
  const image = fixImage(v);
  return image !== v ? image : null;
};

async function cityService(row: CityServiceRow, by: number, apply: boolean): Promise<Result> {
  const slug = `${row.city_slug}/${row.service_slug}`;
  const path = `/${slug}`;
  const intro = fixMedia(row.service_intro_image);
  const secondary = fixMedia(row.secondary_image);
  const changes = [
    ...(intro ? [`intro media "${row.service_intro_image}" → "${intro}"`] : []),
    ...(secondary ? [`secondary media "${row.secondary_image}" → "${secondary}"`] : []),
  ];
  if (!changes.length) return { section: 'C', path, outcome: 'already', detail: 'nothing to fix' };
  if (!apply) return { section: 'C', path, outcome: 'would-load', detail: `would publish: ${changes.join('; ')}` };
  // The legacy editor's payload. Every column is carried VERBATIM (paragraphs/faqs in their stored
  // JSON shape, parent_slug — the writer sets it, not COALESCE), so the media slot is the only change.
  const content = {
    serviceIntroHeading: row.service_intro_heading,
    serviceIntroParagraphs: row.service_intro_paragraphs,
    serviceIntroImage: intro ?? row.service_intro_image,
    secondaryHeading: row.secondary_heading,
    secondaryParagraphs: row.secondary_paragraphs,
    secondaryImage: secondary ?? row.secondary_image,
    faqs: row.faqs,
    metaTitle: row.meta_title,
    metaDescription: row.meta_description,
    parentSlug: row.parent_slug,
  };
  const id = (await createDraft({ pageType: 'city-service', pageSlug: slug, label: await nextLabel('city-service', slug), content, createdBy: by })).id;
  await publishDraft(id, by);
  const after = (await pool.query<CityServiceRow>(`SELECT * FROM city_service_pages WHERE city_slug = $1 AND service_slug = $2`, [row.city_slug, row.service_slug])).rows[0];
  if (!after || fixMedia(after.service_intro_image) || fixMedia(after.secondary_image) || after.parent_slug !== row.parent_slug) {
    return { section: 'C', path, outcome: 'failed', detail: `published version #${id} but the live row does not read back fixed` };
  }
  return { section: 'C', path, outcome: 'loaded', detail: `published version #${id}: ${changes.join('; ')}` };
}

// ── D. Sewer v2 hub (company rating tokens) ──────────────────────────────────────────────────────

export const SEWER_TRUST = '{{company_rating}} Stars in Google Reviews';
export const SEWER_RATING = '{{company_rating}}';
export const SEWER_STARS = '{{company_rating}} out of 5 stars';
const OLD_TRUST = /^\d\.\d Stars in Google Reviews$/;
const OLD_RATING = /^\d\.\d$/;
const OLD_STARS = /^\d\.\d out of 5 stars$/;

const SEWER_PATHS = ['/services/sewer', ...SEWER_V2_SERVICE_SLUGS.map((s) => `/${s}`)];

async function sewerHub(by: number, apply: boolean): Promise<Result> {
  const path = '/services/sewer (+ the shared rail on the 9 sewer service pages)';
  const row = (await pool.query<{ status: string; v2: (SewerHubStored & { schema?: number }) | null; mt: string | null; md: string | null }>(
    `SELECT status, v2_content AS v2, meta_title AS mt, meta_description AS md FROM service_category_pages WHERE slug = $1`,
    [SEWER_V2_HUB_SLUG]
  )).rows[0];
  if (!row || !row.v2 || row.status !== 'published') return { section: 'D', path, outcome: 'not-applied', detail: `no published Sewer v2 hub row (${row ? row.status : 'no row'}) — left alone` };
  const v2 = JSON.parse(JSON.stringify(row.v2)) as SewerHubStored;
  const changes: string[] = [];
  const errs: string[] = [];
  const swap = (name: string, current: string, target: string, old: RegExp, set: (v: string) => void) => {
    if (current === target) return;
    if (!old.test(current)) {
      errs.push(`${name} was edited in /admin since ("${current}")`);
      return;
    }
    set(target);
    changes.push(`${name} "${current}" → "${target}"`);
  };
  // The trust item(s) by shape, not position; none at all = the stripe was edited.
  const ti = v2.hub.trust.items.map((t, i) => (t === SEWER_TRUST || OLD_TRUST.test(t) ? i : -1)).filter((i) => i >= 0);
  if (!ti.length) errs.push('no Google rating item in the hub trust stripe');
  for (const i of ti) swap(`hub trust item ${i + 1}`, v2.hub.trust.items[i], SEWER_TRUST, OLD_TRUST, (v) => (v2.hub.trust.items[i] = v));
  swap('hub review rating', v2.hub.reviews.rating, SEWER_RATING, OLD_RATING, (v) => (v2.hub.reviews.rating = v));
  swap('hub review stars label', v2.hub.reviews.ratingStarsLabel, SEWER_STARS, OLD_STARS, (v) => (v2.hub.reviews.ratingStarsLabel = v));
  const ri = v2.shared.rail.trust.map((t, i) => (t.label === SEWER_TRUST || OLD_TRUST.test(t.label) ? i : -1)).filter((i) => i >= 0);
  if (!ri.length) errs.push('no Google rating item in the shared rail trust list');
  for (const i of ri) swap(`shared rail trust item ${i + 1}`, v2.shared.rail.trust[i].label, SEWER_TRUST, OLD_TRUST, (v) => (v2.shared.rail.trust[i].label = v));
  if (errs.length) return { section: 'D', path, outcome: 'edited', detail: errs.join('; ') };
  if (!changes.length) return { section: 'D', path, outcome: 'already', detail: 'already on the company rating token' };
  if (!apply) return { section: 'D', path, outcome: 'would-load', detail: `would publish: ${changes.join('; ')}` };
  const content: SewerV2DraftContent = { template: SEWER_V2_TEMPLATE, sewerV2: v2, metaTitle: row.mt ?? '', metaDescription: row.md ?? '' };
  // createDraft runs the Sewer v2 lock (conformHub) on the content; publishDraft runs it again.
  const id = (await createDraft({ pageType: 'service', pageSlug: SEWER_V2_HUB_SLUG, label: await nextLabel('service', SEWER_V2_HUB_SLUG), content, createdBy: by, templateType: SEWER_V2_TEMPLATE })).id;
  await publishDraft(id, by);
  const after = (await pool.query<{ v2: SewerHubStored }>(`SELECT v2_content AS v2 FROM service_category_pages WHERE slug = $1`, [SEWER_V2_HUB_SLUG])).rows[0]?.v2;
  if (
    !after ||
    after.hub.reviews.rating !== SEWER_RATING ||
    after.hub.reviews.ratingStarsLabel !== SEWER_STARS ||
    !after.hub.trust.items.includes(SEWER_TRUST) ||
    !after.shared.rail.trust.some((t) => t.label === SEWER_TRUST) ||
    /\b4\.8\b/.test(JSON.stringify([after.hub.trust, after.hub.reviews.rating, after.hub.reviews.ratingStarsLabel, after.shared.rail.trust]))
  ) {
    return { section: 'D', path, outcome: 'failed', detail: `published version #${id} but the live row does not read back with the tokens` };
  }
  return { section: 'D', path, outcome: 'loaded', detail: `published version #${id}: ${changes.join('; ')}` };
}

// ── main ─────────────────────────────────────────────────────────────────────────────────────────

async function main() {
  announceMode(SCRIPT, mode);
  const apply = mode === 'commit';
  const by = await authorId();
  const results: Result[] = [];
  const run = (s: Result['section']) => !only || only.toUpperCase() === s;

  if (run('A')) for (const slug of LEGACY_SUB_SERVICE) results.push(await subService(slug, by, apply));

  if (run('B')) {
    const slugs = (await pool.query<{ slug: string }>(`SELECT slug FROM main_pages WHERE content::text ~* $1 ORDER BY slug`, ['(^|/)manplumber\\.webp'])).rows.map((r) => r.slug);
    for (const slug of slugs) results.push(await mainPage(slug, by, apply));
  }

  if (run('C')) {
    // Rows a legacy template renders: published, no v2 content. A V2 page renders from v2_content and
    // a hub renders from hub_content, so their leftover legacy columns are reported, not rewritten.
    const rows = (
      await pool.query<CityServiceRow>(
        `SELECT city_slug, service_slug, service_intro_heading, service_intro_paragraphs, service_intro_image,
                secondary_heading, secondary_paragraphs, secondary_image, faqs, meta_title, meta_description, parent_slug
           FROM city_service_pages
          WHERE status = 'published' AND v2_content IS NULL
            AND (service_intro_image ~* $1 OR secondary_image ~* $1)
          ORDER BY city_slug, service_slug`,
        ['^vid_|^[A-Za-z0-9_-]{11}$|youtu\\.?be|(^|/)manplumber\\.webp']
      )
    ).rows;
    for (const r of rows) results.push(await cityService(r, by, apply));
    const leftover = (
      await pool.query<{ n: string }>(
        `SELECT count(*) AS n FROM city_service_pages WHERE v2_content IS NOT NULL AND (service_intro_image ~* $1 OR secondary_image ~* $1)`,
        ['^vid_|(^|/)manplumber\\.webp']
      )
    ).rows[0].n;
    if (Number(leftover)) console.log(`  i ${leftover} City Service V2 row(s) still hold a vid_/manplumber value in a LEGACY column — not rendered (the page reads v2_content), left alone`);
  }

  if (run('D')) {
    const d = await sewerHub(by, apply);
    results.push(d);
    if (d.outcome === 'loaded' && sewerChangedFile) {
      mkdirSync(dirname(sewerChangedFile), { recursive: true });
      appendFileSync(sewerChangedFile, SEWER_PATHS.map((p) => `${p}\n`).join(''));
    }
  }

  const of = (o: Outcome) => results.filter((r) => r.outcome === o);
  for (const r of results) {
    if (r.section === 'C' && (r.outcome === 'loaded' || r.outcome === 'would-load' || r.outcome === 'already')) continue;
    console.log(`  ${r.section} ${r.outcome.padEnd(11)} ${r.path} — ${r.detail}`);
  }
  const c = results.filter((r) => r.section === 'C');
  if (c.length) {
    const sample = c.find((r) => r.outcome === 'loaded' || r.outcome === 'would-load');
    if (sample) console.log(`  C e.g. ${sample.path} — ${sample.detail}`);
    console.log(`  C city service pages: ${c.filter((r) => r.outcome === 'loaded').length} published, ${c.filter((r) => r.outcome === 'would-load').length} would publish, ${c.filter((r) => r.outcome === 'already').length} already`);
  }

  const failed = of('failed');
  const edited = of('edited');
  if (failed.length) {
    console.error(`FAILED: ${failed.map((f) => f.path).join(', ')}`);
    process.exitCode = 1;
    verdict(SCRIPT, 'NOT-APPLIED (guard tripped)', `${failed.length} page(s) did not land`);
    return;
  }
  const tail = edited.length ? `; ${edited.length} skipped as edited in /admin: ${edited.map((e) => e.path).join(', ')}` : '';
  if (!apply) {
    verdict(SCRIPT, 'NOT-APPLIED (dry run)', `${of('would-load').length} page(s) would change${tail}`);
    return;
  }
  if (edited.length && !of('loaded').length) {
    verdict(SCRIPT, 'NOT-APPLIED (edited in admin)', `${edited.length} page(s) skipped${tail}`);
    return;
  }
  verdict(SCRIPT, of('loaded').length ? 'APPLIED' : 'ALREADY-APPLIED', `${of('loaded').length} page(s) published${tail}`);
}

main()
  .catch((e) => {
    console.error('FAILED:', e);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
