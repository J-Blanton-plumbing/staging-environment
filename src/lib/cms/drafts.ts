import pool from '@/lib/db';
import { updateCityCmsContent } from '@/lib/cms/city-pages';
import { updateServiceCmsContent } from '@/lib/cms/service-pages';
import { updateEpCmsContent } from '@/lib/cms/emergency-plumbing';
import { updateCityServiceCmsContent } from '@/lib/cms/city-service-pages';
import { updateSubServiceCmsContent } from '@/lib/cms/sub-service-pages';
import { updateMainPage } from '@/lib/cms/main-pages';
import { updateArticleCmsContent } from '@/lib/cms/article-pages';
import { sanitizeArticleV2Content } from '@/lib/cms/article-v2-sanitize';
import { isArticleV2Object, normalizeArticleTemplate } from '@/lib/cms/article-v2';
import { normalizeSa, saPublishProblems } from '@/lib/cms/straight-answers';
import { normalizeTermSelection, withStraightAnswersTopic } from '@/lib/cms/kh-taxonomy-types';
import { writeChangelog } from '@/lib/cms/changelog';
import { ConflictError, NotFoundError, ValidationError } from '@/lib/cms/errors';
import {
  checkUnpublishAllowed,
  pageTypeAliasesFor,
  setLiveStatusInTx,
} from '@/lib/cms/page-status';
import { clearSitemapCache } from '@/lib/sitemap/render';
import { assertSewerV2Publishable, assertSewerV2VersionWritable, prepareSewerV2VersionContent, writeSewerV2Live } from '@/lib/cms/sewer-v2-write';
import { isSewerV2DraftContent, SEWER_V2_TEMPLATE } from '@/lib/sewer-v2-cms/model';
import { assertWhPublishable, assertWhVersionWritable, prepareWhVersionContent, writeWhLive } from '@/lib/cms/water-heater-v2-write';
import { isWhV2DraftContent, whTemplateOf } from '@/lib/water-heater-v2-cms/model';
import {
  assertCityHubPublishable,
  assertCityHubVersionWritable,
  cityHubTemplateFor,
  prepareCityHubVersionContent,
  writeCityHubLive,
  writeCityHubSharedLive,
} from '@/lib/cms/city-hubs-write';
import { CITY_HUB_SHARED_PAGE_TYPE, isCityHubDraftContent, isCityHubSharedDraftContent } from '@/lib/city-hub-cms/model';
import {
  assertCityServiceV2Publishable,
  assertCityServiceV2VersionWritable,
  prepareCityServiceV2VersionContent,
  writeCityServiceV2Live,
} from '@/lib/cms/city-services-v2-write';
import { CITY_SERVICE_V2_TEMPLATE, isCityServiceV2DraftContent } from '@/lib/city-service-v2-cms/model';
import { HOME_2026_PAGE_TYPE, HOME_2026_SLUG, HOME_2026_TEMPLATE, isHome2026Content } from '@/lib/cms/home-2026-content';

export interface DraftRow {
  id: number;
  page_type: string;
  page_slug: string;
  label: string;
  content: unknown;
  /**
   * Brief 67 (Track A) — the template the draft was authored for. Lets the
   * preview always render that template even if the live page has since switched
   * (e.g. a V2 draft on a still-V1 live page). Null for older drafts / page types
   * without a template concept.
   */
  template_type: string | null;
  /**
   * Brief 75 (DP-1) — optimistic-concurrency version of the draft row itself.
   * Every save must send the version it last read; updateDraftContent rejects on
   * mismatch (409) and increments on success.
   */
  version: number;
  /**
   * Brief 75 (DP-2) — the live content row's `version` captured when this draft
   * was created. publishDraft blocks if the live row has moved past it. Null when
   * the page had no live row at creation, or for the page type has no version.
   */
  base_version: number | null;
  created_by: number;
  creator_name: string;
  created_at: string;
  published_at: string | null;
  /**
   * Brief 159 (Track A1) — the CURRENT publication pointer: is this the version
   * whose content is live? Exactly one version of a page may carry it, enforced
   * by the partial unique index `page_drafts_one_published_per_page` rather than
   * by application code, so a writer that forgets to clear the old flag fails
   * loudly instead of producing two "Published" versions a second time.
   *
   * Deliberately NOT the same column as `published_at`, which is HISTORY — the
   * timestamp of the last time this version was published, kept even after
   * another version supersedes it. Overloading one column for both is how the
   * sidebar ended up unable to say which version the public actually sees.
   */
  is_published: boolean;
}

/** The column list every draft read shares — one place, so a new column lands everywhere. */
const DRAFT_COLUMNS = `d.id, d.page_type, d.page_slug, d.label, d.content, d.template_type,
              d.version, d.base_version, d.is_published,
              d.created_by, u.name AS creator_name, d.created_at, d.published_at`;

/**
 * Brief 75 — read the live content row's version + template for a draft's target,
 * so createDraft can snapshot a baseline (DP-2) and publishDraft can detect that
 * the live page moved on (DP-2) or switched templates (DP-4). Returns null for
 * page types without a mapped live table (checks are then skipped).
 */
async function getLivePageState(
  pageType: string,
  pageSlug: string
): Promise<{ version: number; templateType: string | null } | null> {
  let res;
  switch (pageType) {
    case 'city':
    case 'city-coverage':
    case 'city-local':
    case 'local-office-v2':
      res = await pool.query('SELECT version, template_type FROM city_pages WHERE city_slug = $1', [pageSlug]);
      break;
    case 'service':
      res = await pool.query('SELECT version, NULL::text AS template_type FROM service_category_pages WHERE slug = $1', [pageSlug]);
      break;
    case 'sub-service':
      res = await pool.query('SELECT version, NULL::text AS template_type FROM sub_service_pages WHERE slug = $1', [pageSlug]);
      break;
    case 'emergency-plumbing':
      // Brief 145 (Track D): ORDER BY id for the same reason as the reader in
      // cms/emergency-plumbing.ts — this singleton table held 7 rows with
      // independent `version` counters, so an unordered LIMIT 1 could read the
      // optimistic-lock version off a different row than the one it guards.
      res = await pool.query('SELECT version, NULL::text AS template_type FROM emergency_plumbing_page ORDER BY id LIMIT 1');
      break;
    case 'city-service': {
      const [citySlug, serviceSlug] = pageSlug.split('/');
      res = await pool.query(
        'SELECT version, NULL::text AS template_type FROM city_service_pages WHERE city_slug = $1 AND service_slug = $2',
        [citySlug, serviceSlug]
      );
      break;
    }
    // Brief 121 fix: 'main' is the page_type every main_pages editor actually
    // sends (the four named types below are legacy pre-unification values kept
    // for old draft rows). Without this case, main-page drafts were created
    // with base_version NULL — silently skipping the DP-2 staleness guard.
    // Brief 220: the Homepage 2026 record's live template is fixed — every version of it must carry
    // the same stamp (DP-4 then refuses anything else).
    case HOME_2026_PAGE_TYPE:
      res = await pool.query(`SELECT version, '${HOME_2026_TEMPLATE}'::text AS template_type FROM main_pages WHERE slug = $1`, [pageSlug]);
      break;
    case 'main':
    case CITY_HUB_SHARED_PAGE_TYPE:
    case 'financing':
    case 'customer-stories':
    case 'help-and-support':
    case 'locations':
      res = await pool.query('SELECT version, NULL::text AS template_type FROM main_pages WHERE slug = $1', [pageSlug]);
      break;
    default:
      return null;
  }
  if (!res.rows[0]) return null;
  return { version: res.rows[0].version ?? 0, templateType: res.rows[0].template_type ?? null };
}

/**
 * Brief 190 (hard rule 4) — an article version's `v2` fields are sanitized on the
 * way INTO page_drafts, not only at publish, so no stored copy of them — draft or
 * live — ever holds markup the V2 rules forbid. Only the `v2` key of 'article'
 * content is touched; every other page type's content is stored exactly as sent,
 * as before (the body keeps its existing publish-time + render-time sanitizing).
 */
function sanitizeVersionContent(pageType: string, content: unknown): unknown {
  if (pageType !== 'article' || !content || typeof content !== 'object' || Array.isArray(content)) return content;
  const c = content as Record<string, unknown>;
  // Brief 233: a watch-page version is always filed under Straight Answers (kh-taxonomy-types.ts), so
  // the editor shows the tag the publish writer is going to write.
  const out: Record<string, unknown> =
    normalizeArticleTemplate(c.template) === 'sa-watch' ? { ...c, terms: withStraightAnswersTopic(normalizeTermSelection(c.terms)) } : c;
  if (!('v2' in out) || !isArticleV2Object(out.v2)) return out;
  return { ...out, v2: sanitizeArticleV2Content(out.v2) };
}

/**
 * Brief 233 (Track D) — a Straight Answers watch page cannot be PUBLISHED without its YouTube video
 * id, its upload date and its H1 (the article title): the VideoObject Google needs is built from
 * those three. Saving a version without them is fine (work in progress); publishing is refused (422).
 * Only an article version whose template is 'sa-watch' is checked.
 */
function assertSaWatchPublishable(pageType: string, content: unknown): void {
  if (pageType !== 'article' || !content || typeof content !== 'object' || Array.isArray(content)) return;
  const c = content as Record<string, unknown>;
  if (normalizeArticleTemplate(c.template) !== 'sa-watch') return;
  const v2 = c.v2 && typeof c.v2 === 'object' ? (c.v2 as Record<string, unknown>) : {};
  const problems = saPublishProblems(typeof c.title === 'string' ? c.title : '', normalizeSa(v2.sa));
  if (problems.length) throw new ValidationError(`This Straight Answers page can’t be published yet: ${problems.join(' ')}`);
}

/**
 * Brief 220 — Homepage 2026 content lives only in Homepage 2026 versions (page_type 'home-2026',
 * slug 'home-2026'), and those versions hold only Homepage 2026 content. Any other combination — a
 * Classic payload sent to the 2026 record, 2026 content sent to the Classic 'home' page or anywhere
 * else, a 'main' version of the slug 'home-2026' — is refused (422) before anything is written.
 */
function assertHome2026Placement(pageType: string, pageSlug: string, content: unknown): void {
  const is2026Target = pageType === HOME_2026_PAGE_TYPE;
  if (is2026Target && pageSlug !== HOME_2026_SLUG) throw new ValidationError('Homepage 2026 versions belong to the Homepage 2026 record only.');
  if (!is2026Target && pageSlug === HOME_2026_SLUG) throw new ValidationError('The Homepage 2026 record is edited in the Homepage 2026 editor only.');
  if (content === undefined || content === null) return;
  if (is2026Target !== isHome2026Content(content)) {
    throw new ValidationError(
      is2026Target
        ? 'This content is not Homepage 2026 content, so it can’t be saved to Homepage 2026.'
        : 'Homepage 2026 content can only be saved to the Homepage 2026 record.'
    );
  }
}

export async function createDraft({
  pageType,
  pageSlug,
  label,
  content,
  createdBy,
  templateType,
}: {
  pageType: string;
  pageSlug: string;
  label: string;
  content: unknown;
  createdBy: number;
  templateType?: string | null;
}): Promise<DraftRow> {
  // Brief 204: the 10 Sewer v2 pages accept only v2 content (sanitised + layout-locked, or a 422),
  // and v2 content is accepted nowhere else. Every other page type passes through unchanged.
  content = prepareSewerV2VersionContent(pageType, pageSlug, content);
  if (isSewerV2DraftContent(content)) templateType = SEWER_V2_TEMPLATE;
  // Brief 222: the same rule for the 6 water heater pages, stamped with their template version.
  content = prepareWhVersionContent(pageType, pageSlug, content);
  if (isWhV2DraftContent(content)) templateType = whTemplateOf(content);
  // Brief 212: City Hub / shared-record / City Service V2 versions are sanitised + layout-locked the
  // same way (422 on anything an editor must fix), and stamped with their template.
  content = await prepareCityHubVersionContent(pageType, pageSlug, content);
  content = await prepareCityServiceV2VersionContent(pageType, pageSlug, content);
  templateType = cityHubTemplateFor(content) ?? (isCityServiceV2DraftContent(content) ? CITY_SERVICE_V2_TEMPLATE : templateType);
  // Brief 220: Homepage 2026 content goes ONLY into a Homepage 2026 version (stamped), and nothing
  // else does — so Classic content can never open in the 2026 editor, or the reverse.
  assertHome2026Placement(pageType, pageSlug, content);
  if (pageType === HOME_2026_PAGE_TYPE) templateType = HOME_2026_TEMPLATE;

  // Brief 75 (DP-2): snapshot the live row's current version so publishDraft can
  // later detect that the live page changed after this draft was captured.
  const live = await getLivePageState(pageType, pageSlug);
  const baseVersion = live?.version ?? null;

  const client = await pool.connect();
  try {
    // Brief 159 (Track A1): `is_published` is NOT in this column list, and there
    // is deliberately no parameter for it. A new version is always a Draft — no
    // override, no exception. That is expectation 1 from the marketing report
    // ("I saved it as Version 2 so I could work on it as a draft"), and making it
    // impossible to express beats making it easy to get right.
    const res = await client.query<Omit<DraftRow, 'creator_name'>>(
      `INSERT INTO page_drafts (page_type, page_slug, label, content, created_by, template_type, base_version)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, page_type, page_slug, label, content, template_type, version, base_version,
                 is_published, created_by, created_at, published_at`,
      [pageType, pageSlug, label, JSON.stringify(sanitizeVersionContent(pageType, content)), createdBy, templateType ?? null, baseVersion]
    );
    return { ...res.rows[0], creator_name: '' };
  } finally {
    client.release();
  }
}

export async function getDraftsForPage({
  pageType,
  pageSlug,
}: {
  pageType: string;
  pageSlug: string;
}): Promise<DraftRow[]> {
  const client = await pool.connect();
  try {
    const res = await client.query<DraftRow>(
      `SELECT ${DRAFT_COLUMNS}
         FROM page_drafts d
         JOIN cms_users u ON u.id = d.created_by
        WHERE d.page_type = $1 AND d.page_slug = $2
        ORDER BY d.created_at DESC`,
      [pageType, pageSlug]
    );
    return res.rows;
  } finally {
    client.release();
  }
}

export async function getDraft(id: number): Promise<DraftRow | null> {
  const client = await pool.connect();
  try {
    const res = await client.query<DraftRow>(
      `SELECT ${DRAFT_COLUMNS}
         FROM page_drafts d
         JOIN cms_users u ON u.id = d.created_by
        WHERE d.id = $1`,
      [id]
    );
    return res.rows[0] ?? null;
  } finally {
    client.release();
  }
}

/**
 * Brief 147 (Track B) — re-baseline a draft's DP-2 staleness marker onto the
 * live row's CURRENT version.
 *
 * WHY THIS EXISTS. `base_version` was snapshotted once, when the draft was
 * created, and never moved again. But the editor that owns the draft can also
 * write the live row directly (the "Save Page" button) — and that write bumps
 * `version`. From then on the author's OWN draft looked stale to publishDraft,
 * so Publish reported "The live page has changed since this draft was created"
 * about a change the author had just made themselves, in the same browser tab.
 * Reloading did not help: `base_version` is stored on the draft row, so the
 * false conflict survived until the draft was deleted and re-created.
 *
 * WHY THIS IS STILL SAFE. The live version is re-read HERE, server-side — the
 * caller cannot supply it. And the client only calls this after a direct save
 * that the optimistic lock already accepted, which is only possible when the
 * live row was still at the version this editor loaded. A foreign session's
 * edit therefore fails that save with a 409 BEFORE anything is re-baselined, so
 * the genuine "someone else changed the live page" warning is untouched.
 *
 * Only the draft's own creator may re-baseline it (the same rule deleteDraft
 * uses), so one editor can never quietly clear another editor's staleness flag.
 */
export async function rebaselineDraft(
  id: number,
  requestingUserId: number
): Promise<{ baseVersion: number | null }> {
  const draft = await getDraft(id);
  if (!draft) throw new NotFoundError(`Draft ${id} not found`);
  if (draft.created_by !== requestingUserId) {
    const err = new Error('Forbidden: you can only re-baseline your own drafts');
    (err as NodeJS.ErrnoException).code = '403';
    throw err;
  }
  const live = await getLivePageState(draft.page_type, draft.page_slug);
  // A page type with no live table (e.g. 'article') has no version to track —
  // base_version stays null and the DP-2 guard stays skipped, as before.
  if (!live) return { baseVersion: draft.base_version };

  const client = await pool.connect();
  try {
    await client.query('UPDATE page_drafts SET base_version = $1 WHERE id = $2', [live.version, id]);
    return { baseVersion: live.version };
  } finally {
    client.release();
  }
}

/**
 * Publishes a draft onto its live row and returns the live row's NEW version.
 *
 * Brief 147 (Track B): the new version is returned so the editor can refresh
 * the optimistic-lock token it is holding. Publishing bumps `version` (the
 * writers below all do `version = version + 1`), and until this returned it,
 * every direct save after a publish 409'd with "changed by someone else" until
 * the editor did a full browser reload.
 */
export async function publishDraft(
  id: number,
  publishedBy: number
): Promise<{ liveVersion: number | null; publishedDraftId: number }> {
  const draft = await getDraft(id);
  if (!draft) throw new Error(`Draft ${id} not found`);

  // Standalone pages managed via the main_pages table all share one writer.
  const mainPageWriter = (slug: string, content: unknown, by: number) =>
    updateMainPage(slug, content, by);

  // Writers return the new content-row version, but not all of them and not in one
  // shape — the map value stays loose (Promise<unknown>) to accept every writer.
  // Brief 147 re-reads the version from getLivePageState after the write instead of
  // trying to unify those return types.
  const writers: Record<string, (slug: string, content: unknown, by: number) => Promise<unknown>> = {
    city: (slug, content, by) =>
      updateCityCmsContent(slug, content as Parameters<typeof updateCityCmsContent>[1], by),
    // city-coverage and city-local both use the same city writer
    'city-coverage': (slug, content, by) =>
      updateCityCmsContent(slug, content as Parameters<typeof updateCityCmsContent>[1], by),
    'city-local': (slug, content, by) =>
      updateCityCmsContent(slug, content as Parameters<typeof updateCityCmsContent>[1], by),
    // Brief 67 — V2 cities write to the same city_pages table as city-local.
    'local-office-v2': (slug, content, by) =>
      updateCityCmsContent(slug, content as Parameters<typeof updateCityCmsContent>[1], by),
    'emergency-plumbing': (_slug, content, by) =>
      updateEpCmsContent(content as Parameters<typeof updateEpCmsContent>[0], by),
    service: (slug, content, by) =>
      updateServiceCmsContent(slug, content as Parameters<typeof updateServiceCmsContent>[1], by),
    // Brief 75 (CQ-1) — sub-service pages get their own page_type + writer so they
    // publish to sub_service_pages instead of being mis-dispatched to `service`.
    'sub-service': (slug, content, by) =>
      updateSubServiceCmsContent(slug, content as Record<string, unknown>, by),
    'city-service': (slug, content, _by) => {
      const [citySlug, serviceSlug] = slug.split('/');
      return updateCityServiceCmsContent(
        citySlug,
        serviceSlug,
        content as Parameters<typeof updateCityServiceCmsContent>[2]
      );
    },
    // Standalone pages — write to the main_pages table (Brief 66, Track D).
    // Brief 121 fix: every main_pages editor saves drafts with page_type
    // 'main' (see useDraftVersions call sites), but only these four legacy
    // pre-unification keys were registered — so publishing ANY main-page
    // draft threw `No writer for page_type "main"`. The 'main' key routes to
    // the same shared writer; the four legacy keys stay for any old rows.
    // Brief 159: articles gained a writer. The editor has created 'article'
    // versions since Brief 85, but this map had no key for them, so Publish threw
    // `No writer for page_type "article"` — invisible only because the Status row
    // used to write cms_articles.status through a separate PATCH.
    article: (slug, content, by) =>
      updateArticleCmsContent(slug, content as Parameters<typeof updateArticleCmsContent>[1], by),
    main:               mainPageWriter,
    // Brief 220: the Homepage 2026 record (main_pages row 'home-2026') — the shared main-page writer,
    // which runs sanitizeHome2026Content for this slug.
    [HOME_2026_PAGE_TYPE]: mainPageWriter,
    financing:          mainPageWriter,
    'customer-stories': mainPageWriter,
    'help-and-support': mainPageWriter,
    locations:          mainPageWriter,
  };

  // Brief 204: an old-shaped version (pre-v2 archive, legacy draft) can never be published onto
  // one of the 10 Sewer v2 pages, and v2 content never onto any other page — refused HERE, before
  // any writer runs, so the admin button, the preview banner and a stale tab are all covered.
  assertSewerV2Publishable(draft.page_type, draft.page_slug, draft.content);
  assertWhPublishable(draft.page_type, draft.page_slug, draft.content);
  // Brief 212: the same guard for City Hub rows, the shared City Hub record and City Service V2 rows,
  // plus the publish-only checks (no placeholder, no empty required field — 422).
  await assertCityHubPublishable(draft.page_type, draft.page_slug, draft.content);
  await assertCityServiceV2Publishable(draft.page_type, draft.page_slug, draft.content);
  // Brief 220: a Homepage 2026 version publishes only onto the Homepage 2026 record, and only when it
  // carries the stamp; Classic ('main'/'home') versions never reach that record.
  assertHome2026Placement(draft.page_type, draft.page_slug, draft.content);
  assertSaWatchPublishable(draft.page_type, draft.content);
  if (draft.page_type === HOME_2026_PAGE_TYPE && draft.template_type !== HOME_2026_TEMPLATE) {
    throw new ConflictError('This version was not made in the Homepage 2026 editor, so it can’t be published to Homepage 2026.');
  }
  const hubVersion = isCityHubDraftContent(draft.content);
  const writer = isSewerV2DraftContent(draft.content)
    ? (slug: string, content: unknown, by: number) => writeSewerV2Live(draft.page_type, slug, content, by)
    : isWhV2DraftContent(draft.content)
      ? (slug: string, content: unknown, by: number) => writeWhLive(draft.page_type, slug, content, by)
    : hubVersion
      ? (slug: string, content: unknown, by: number) => writeCityHubLive(slug, content, by)
      : isCityHubSharedDraftContent(draft.content)
        ? (_slug: string, content: unknown, by: number) => writeCityHubSharedLive(content, by)
        : isCityServiceV2DraftContent(draft.content)
          ? (slug: string, content: unknown) => writeCityServiceV2Live(slug, content)
          : writers[draft.page_type];
  if (!writer) throw new Error(`No writer for page_type "${draft.page_type}"`);

  // Brief 75 — staleness guards before we overwrite the live row.
  const live = await getLivePageState(draft.page_type, draft.page_slug);

  // DP-4: a draft authored for one template must not publish onto a live page that
  // has since switched — its empty template-specific fields would blank live
  // sections. Block and require reconciliation.
  // Brief 212: a City Hub version is the exception — its writer switches the row to City Hub in the
  // same UPDATE (remembering the previous template), so "re-apply after a restore" is one publish.
  if (
    !hubVersion &&
    draft.template_type &&
    live?.templateType &&
    draft.template_type !== live.templateType
  ) {
    throw new ConflictError(
      `This draft was authored for the "${draft.template_type}" template, but the live page now uses "${live.templateType}". Switch the draft's template (or the live page's) to match before publishing.`
    );
  }

  // DP-2: a draft must not overwrite live edits made after it was captured.
  if (draft.base_version != null && live && live.version !== draft.base_version) {
    throw new ConflictError(
      'The live page has changed since this draft was created. Review the differences before publishing so you do not overwrite newer edits.'
    );
  }

  await writer(draft.page_slug, draft.content, publishedBy);

  // Brief 147 (Track B): re-read the live version AFTER the write rather than
  // trusting each writer's return shape (they differ), so this is one authority
  // for every page type — including the ones whose writer returns nothing.
  const after = await getLivePageState(draft.page_type, draft.page_slug);
  const liveVersion = after?.version ?? null;

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Brief 147 (Track B): publishing bumps the live row's version, which used to
    // leave THIS draft instantly stale against its own publish — a second publish
    // of the same draft, or any later edit-and-publish cycle, false-positived the
    // DP-2 guard. Move its baseline forward to the state it just created.
    await client.query(
      `UPDATE page_drafts SET published_at = NOW(), base_version = COALESCE($2, base_version) WHERE id = $1`,
      [id, liveVersion]
    );

    // ── Brief 159 (Track A1) — move the publication pointer, atomically ──────
    // Clear every sibling FIRST: the partial unique index would reject the SET
    // below if two rows were momentarily flagged, so ordering here is what makes
    // "no window in which both are set" true rather than merely intended. The
    // sibling sweep spans every page_type ALIAS (city-local, financing, …) that
    // resolves to the same page, so a legacy row can't stay flagged as live.
    await client.query(
      `UPDATE page_drafts
          SET is_published = FALSE
        WHERE page_type = ANY($1) AND page_slug = $2 AND id <> $3 AND is_published`,
      [pageTypeAliasesFor(draft.page_type), draft.page_slug, id]
    );
    await client.query(`UPDATE page_drafts SET is_published = TRUE WHERE id = $1`, [id]);

    // The derived render gate (Track A2), written in the SAME transaction and
    // nowhere else. Publishing a version always makes the page live — including
    // a page that a previous unpublish had taken dark (Track E3, the way back).
    await setLiveStatusInTx(client, draft.page_type, draft.page_slug, 'published');

    await writeChangelog(client, draft.page_type, draft.page_slug, publishedBy, {
      source: 'draft-publish',
      draft_id: id,
      draft_label: draft.label,
      content: draft.content,
    });
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }

  // Brief 159 (Track E1): the sitemap children are memoised in-process (15 min
  // for pages/cities/articles, SIX HOURS for the city-service shards). A publish
  // that brings a dark page back would otherwise leave it absent from the sitemap
  // for that whole window while the route serves 200, and the deploy's live SEO
  // validator would read the mismatch as a defect. Dropping the memo makes the
  // sitemap agree with the route on the next request.
  clearSitemapCache();

  return { liveVersion, publishedDraftId: id };
}

/**
 * Brief 159 (Track E) — take the currently-live version back to Draft, which,
 * because no other version is then Published, takes the PAGE off the site.
 *
 * This is the only way a page goes dark. There is no page-level status switch
 * competing with it (E4) and no route that writes a content row's `status`
 * directly — both transitions run through publish/unpublish on a version, so
 * there is exactly one control in the UI and one writer in the database.
 *
 * Refuses, server-side and before anything is written:
 *   • on a version that is not the live one — there is nothing to un-publish on
 *     a Draft, and pretending otherwise is how a control that does nothing ends
 *     up looking like a control that did something;
 *   • on the home page and the top-level service categories (E2 item 3);
 *   • on any page that is the destination of a live 301 (E2 item 2) — that would
 *     turn a working redirect into a redirect to a 404.
 */
export async function unpublishDraft(
  id: number,
  unpublishedBy: number
): Promise<{ path: string | null }> {
  const draft = await getDraft(id);
  if (!draft) throw new NotFoundError(`Draft ${id} not found`);

  if (!draft.is_published) {
    throw new ConflictError(
      `"${draft.label}" is already a Draft — it is not the version currently live, so there is nothing to unpublish.`
    );
  }

  const guard = checkUnpublishAllowed(draft.page_type, draft.page_slug);
  if (!guard.allowed) throw new ConflictError(guard.reason ?? 'This page cannot be unpublished.');

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(`UPDATE page_drafts SET is_published = FALSE WHERE id = $1`, [id]);
    await setLiveStatusInTx(client, draft.page_type, draft.page_slug, 'draft');
    await writeChangelog(client, draft.page_type, draft.page_slug, unpublishedBy, {
      source: 'status-change',
      action: 'unpublish',
      draft_id: id,
      draft_label: draft.label,
      path: guard.path,
    });
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }

  // Brief 159 (Track E1): "the page is removed from the sitemap" has to be true
  // NOW, not up to six hours from now — a URL that 404s while the sitemap still
  // advertises it is exactly the contradiction Brief 152 Fix 3 fails deploys on.
  // Same reasoning as the publish path above.
  clearSitemapCache();

  return { path: guard.path };
}

/**
 * Brief 75 (DP-1) — optimistic-concurrency draft save.
 *
 * When `expectedVersion` is provided the update only lands if the stored row is
 * still at that version; otherwise it throws a ConflictError (→ 409) so the
 * losing editor is told their copy is stale instead of silently clobbering (or
 * being clobbered by) a concurrent save. Returns the new version on success.
 */
export async function updateDraftContent(
  id: number,
  content: unknown,
  expectedVersion?: number | null
): Promise<number> {
  // Brief 116 (Track C): a plain save must never silently contradict the
  // template the draft was stamped with — that's how "Save says OK, Publish
  // says no" happened. If the payload carries a templateType (city editor),
  // it must match the draft's stamp; changing it is retemplateDraft's job.
  const contentTemplate =
    content && typeof content === 'object' && typeof (content as Record<string, unknown>).templateType === 'string'
      ? ((content as Record<string, unknown>).templateType as string)
      : null;

  const client = await pool.connect();
  try {
    // Brief 190: the `v2` sanitizer needs the draft's page type, which this
    // signature does not carry. Brief 204 needs the slug as well (the Sewer v2 guard runs on
    // every save, so a stale legacy editor cannot write old-shaped content onto those pages).
    const t = await client.query<{ page_type: string; page_slug: string; template_type: string | null }>(
      'SELECT page_type, page_slug, template_type FROM page_drafts WHERE id = $1',
      [id]
    );
    if (t.rows[0]) {
      // Brief 204: an old-shaped version of a Sewer v2 page (the pre-v2 archive, a legacy draft) is
      // read-only — v2 content is saved as a NEW version instead, never written over it.
      assertSewerV2VersionWritable(t.rows[0].page_type, t.rows[0].page_slug, t.rows[0].template_type);
      if (content && typeof content === 'object' && 'v2' in (content as Record<string, unknown>)) {
        content = sanitizeVersionContent(t.rows[0].page_type, content);
      }
      content = prepareSewerV2VersionContent(t.rows[0].page_type, t.rows[0].page_slug, content);
      // Brief 222: the same for the water heater pages (old-shaped versions are read-only there).
      assertWhVersionWritable(t.rows[0].page_type, t.rows[0].page_slug, t.rows[0].template_type);
      content = prepareWhVersionContent(t.rows[0].page_type, t.rows[0].page_slug, content);
      // Brief 212: City Hub / shared-record / City Service V2 content is only ever written into a
      // version stamped with that template (anything else is saved as a NEW version), and an
      // old-shaped version of a City Hub or V2 row is read-only.
      const { page_type: pt, page_slug: ps, template_type: tt } = t.rows[0];
      await assertCityHubVersionWritable(pt, ps, tt);
      await assertCityServiceV2VersionWritable(pt, ps, tt);
      const incoming = cityHubTemplateFor(content) ?? (isCityServiceV2DraftContent(content) ? CITY_SERVICE_V2_TEMPLATE : null);
      // Brief 220: a Homepage 2026 version takes only Homepage 2026 content, and the reverse.
      assertHome2026Placement(pt, ps, content);
      if ((tt === HOME_2026_TEMPLATE) !== (pt === HOME_2026_PAGE_TYPE)) {
        throw new ValidationError('This version belongs to the other homepage and can’t be edited here.');
      }
      const v2Stamps = ['city-hub', 'city-hub-shared', CITY_SERVICE_V2_TEMPLATE];
      if ((incoming || (tt && v2Stamps.includes(tt))) && incoming !== tt) {
        throw new ValidationError('This content can’t be saved into this version — save it as a new version instead.');
      }
      content = await prepareCityHubVersionContent(pt, ps, content);
      content = await prepareCityServiceV2VersionContent(pt, ps, content);
    }
    const res = await client.query<{ version: number }>(
      `UPDATE page_drafts
          SET content = $1, version = version + 1
        WHERE id = $2 AND ($3::int IS NULL OR version = $3::int)
          AND ($4::text IS NULL OR template_type IS NULL OR template_type = $4::text)
        RETURNING version`,
      [JSON.stringify(content), id, expectedVersion ?? null, contentTemplate]
    );
    if (res.rowCount === 0) {
      const exists = await client.query<{ version: number; template_type: string | null }>(
        'SELECT version, template_type FROM page_drafts WHERE id = $1',
        [id]
      );
      if (exists.rowCount === 0) throw new NotFoundError(`Draft ${id} not found`);
      const row = exists.rows[0];
      if (expectedVersion != null && row.version !== expectedVersion) {
        throw new ConflictError(
          'This draft was changed elsewhere since you loaded it. Reload to see the latest version before saving.'
        );
      }
      throw new ConflictError(
        `This draft was authored for the "${row.template_type}" template, but you're saving "${contentTemplate}" content onto it. Use "Move draft" to re-template the draft first — a plain save can't change a draft's template.`
      );
    }
    return res.rows[0].version;
  } finally {
    client.release();
  }
}

export async function deleteDraft(id: number, requestingUserId: number): Promise<void> {
  const draft = await getDraft(id);
  if (!draft) throw new Error(`Draft ${id} not found`);
  // Brief 159 (Track C2): deleting the live version would leave the page with no
  // Published version — i.e. silently unpublish it through the DELETE button,
  // bypassing every Track E guardrail. Enforced here rather than only in the UI,
  // because the UI is not the enforcement point.
  if (draft.is_published) {
    throw new ConflictError(
      'This is the version currently live. Publish another version first.'
    );
  }
  if (draft.created_by !== requestingUserId) {
    const err = new Error('Forbidden: you can only delete your own drafts');
    (err as NodeJS.ErrnoException).code = '403';
    throw err;
  }
  const client = await pool.connect();
  try {
    await client.query(`DELETE FROM page_drafts WHERE id = $1`, [id]);
  } finally {
    client.release();
  }
}
