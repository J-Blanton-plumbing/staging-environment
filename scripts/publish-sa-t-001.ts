/**
 * SA T-001 (Straight Answers, scheduled launches) — publishes NEW Straight Answers watch pages
 * whose YouTube video goes public later. Each page is published with its future `v2.sa.upload_date`
 * (Chicago local); the site's release filter (`saReleasedSql`, src/lib/cms/straight-answers.ts)
 * keeps it off every public view until that time, so it appears on its own with no deploy.
 *
 * Content: scripts/data/sa-t-001.json (`{ pages: [...] }`), written from the approved texts of each
 * launch batch (Marketing approves the list before it goes in). Pages can be appended in later
 * deploys: the guard is per slug.
 *
 * Per page (keyed on slug), one transaction, through the app's own createDraft + publishDraft:
 *   • no row yet → a draft row is inserted, then "Version 1 — <LABEL>" is published.
 *   • a row that already exists WITHOUT a <LABEL> version → NOT-APPLIED (the slug is taken), nothing written.
 *   • any version of the slug whose label ends with <LABEL> → ALREADY-APPLIED, for good: later edits
 *     in /admin are never overwritten by a redeploy.
 *   • a page that is not 'sa-watch', or lacks a valid video id / upload date / title → NOT-APPLIED.
 *
 * The deploy FAILS (exit 1) unless every page of the data file ends up live (T-001 lote 2, Antonio
 * 2026-12-28): after the loop, a commit run re-reads EACH slug of the file from the database — the ones
 * published now and the ones ALREADY-APPLIED in earlier deploys — and requires status 'published',
 * template 'sa-watch', an SA T-001 version, and the file's own upload_date and video_id. A page that is
 * NOT-APPLIED or FAILED, a missing data file, or any mismatch exits 1 (a dry run exits 1 for a page it
 * would not publish). Note: editing a page's upload_date or video id in /admin without updating the data
 * file now fails the next deploy, on purpose — the file is the launch calendar. SA_T001_DATA overrides
 * the data path (dev tests only).
 *
 *   npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/publish-sa-t-001.ts          # dry run
 *   npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/publish-sa-t-001.ts commit   # apply
 */
import { existsSync, readFileSync } from 'fs';
import type { Pool, PoolClient } from 'pg';
import { resolveRunMode, verdict } from './lib/run-mode';

const SCRIPT = 'publish-sa-t-001';
const LABEL = 'Straight Answers (SA T-001)';
const DATA = process.env.SA_T001_DATA || 'scripts/data/sa-t-001.json';

const env = existsSync('.env.local') ? readFileSync('.env.local', 'utf8') : '';
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = (env.match(/^DATABASE_URL=(.*)$/m) || [])[1]?.trim() || 'postgresql://postgres:jbp@localhost:5432/jbp_cms';
}

interface Page {
  slug: string;
  template: 'sa-watch';
  title: string;
  excerpt: string;
  image: string;
  metaTitle: string;
  metaDescription: string;
  terms: { primary: string; secondary: string[]; locations: string[] };
  related: string[];
  v2: Record<string, unknown>;
}

/** The Brief 210 binding: the app pool's BEGIN/COMMIT/ROLLBACK become savepoints on OUR client. */
function bindAppPoolToTransaction(appPool: Pool, client: PoolClient): () => void {
  let depth = 0;
  const run = (text: unknown, values?: unknown) => (client.query as (t: unknown, v?: unknown) => Promise<unknown>).call(client, text, values);
  const query = async (text: unknown, values?: unknown) => {
    const verb = typeof text === 'string' ? text.trim().toUpperCase() : '';
    if (verb === 'BEGIN') return run(`SAVEPOINT sa001_${++depth}`);
    if (verb === 'COMMIT') {
      if (depth < 1) throw new Error('COMMIT without BEGIN inside the bound transaction');
      return run(`RELEASE SAVEPOINT sa001_${depth--}`);
    }
    if (verb === 'ROLLBACK') {
      if (depth < 1) return { rows: [], rowCount: 0 };
      await run(`ROLLBACK TO SAVEPOINT sa001_${depth}`);
      return run(`RELEASE SAVEPOINT sa001_${depth--}`);
    }
    return run(text, values);
  };
  const bound = { query, release: () => {} };
  const p = appPool as unknown as Record<string, unknown>;
  const had = { connect: Object.prototype.hasOwnProperty.call(p, 'connect'), query: Object.prototype.hasOwnProperty.call(p, 'query') };
  const orig = { connect: p.connect, query: p.query };
  p.connect = async () => bound;
  p.query = (text: unknown, values?: unknown) => run(text, values);
  return () => {
    if (had.connect) p.connect = orig.connect;
    else delete p.connect;
    if (had.query) p.query = orig.query;
    else delete p.query;
  };
}

async function main(): Promise<number> {
  const mode = resolveRunMode(SCRIPT);
  const host = (() => {
    try {
      return new URL(process.env.DATABASE_URL ?? '').host;
    } catch {
      return '(unparseable DATABASE_URL)';
    }
  })();
  console.log(`${SCRIPT} — ${mode === 'commit' ? 'COMMIT' : 'DRY RUN (each write runs, then is rolled back)'} — database host ${host} — data ${DATA}\n`);
  if (!existsSync(DATA)) {
    verdict(SCRIPT, 'FAILED', `${DATA} not found`);
    return 1;
  }
  const pages = (JSON.parse(readFileSync(DATA, 'utf8')) as { pages: Page[] }).pages ?? [];
  if (!pages.length) {
    verdict(SCRIPT, 'ALREADY-APPLIED', 'no pages in the data file yet');
    return 0;
  }

  const appPool = (await import('../src/lib/db')).default as unknown as Pool;
  const { sanitizeArticleV2Content } = await import('../src/lib/cms/article-v2-sanitize');
  const { createDraft, publishDraft } = await import('../src/lib/cms/drafts');
  const { normalizeSa, saPublishProblems, saReleaseInstant } = await import('../src/lib/cms/straight-answers');

  const c = await appPool.connect();
  let unbind: (() => void) | null = null;
  const lines: string[] = [];
  const counts = { applied: 0, already: 0, blocked: 0 };
  try {
    const author = (await c.query<{ id: number }>(`SELECT id FROM cms_users ORDER BY id LIMIT 1`)).rows[0];

    for (const p of pages) {
      const url = `/knowledge-hub/${p.slug}`;
      const versions = (
        await c.query<{ label: string }>(`SELECT label FROM page_drafts WHERE page_type = 'article' AND page_slug = $1`, [p.slug])
      ).rows;
      if (versions.some((v) => v.label.endsWith(LABEL))) {
        lines.push(`${url}: ALREADY-APPLIED`);
        counts.already++;
        continue;
      }
      const live = (await c.query<{ id: number; status: string }>(`SELECT id, status FROM cms_articles WHERE slug = $1`, [p.slug])).rows[0];
      const v2 = sanitizeArticleV2Content(p.v2);
      const sa = normalizeSa(v2.sa);
      const problems = [
        !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug ?? '') && `slug "${p.slug}" is not a valid slug`,
        p.template !== 'sa-watch' && `template is ${p.template}, not sa-watch`,
        ...saPublishProblems(p.title, sa),
        !author && 'no cms_users row to attribute the version to',
        live && `the slug already exists (id ${live.id}, ${live.status}) and is not an SA T-001 page`,
      ].filter(Boolean);
      if (problems.length) {
        lines.push(`${url}: NOT-APPLIED — ${problems.join('; ')}; nothing written`);
        counts.blocked++;
        continue;
      }

      const releaseAt = saReleaseInstant(sa.upload_date);
      const when = `${sa.upload_date} Chicago (${releaseAt ? releaseAt.toISOString() : '?'})${
        releaseAt && releaseAt.getTime() > Date.now() ? ', SCHEDULED' : ', already past'
      }`;
      const content = {
        title: p.title,
        excerpt: p.excerpt,
        body: '',
        image: p.image,
        terms: p.terms,
        related: p.related,
        template: p.template,
        v2,
        metaTitle: p.metaTitle,
        metaDescription: p.metaDescription,
      };
      const label = `Version ${versions.length + 1} — ${LABEL}`;

      await c.query('BEGIN');
      unbind = bindAppPoolToTransaction(appPool, c);
      try {
        await c.query(
          `INSERT INTO cms_articles (slug, title, excerpt, body, image, status, created_by, updated_by, updated_at)
           VALUES ($1, $2, '', $3, '', 'draft', $4, $4, NOW())`,
          [p.slug, p.title, JSON.stringify({ html: '' }), author.id]
        );
        const draft = await createDraft({ pageType: 'article', pageSlug: p.slug, label, content, createdBy: author.id });
        await publishDraft(draft.id, author.id);
        const after = (
          await c.query<{ status: string; template: string | null; title: string; vp: boolean; tags: string[]; upload: string | null }>(
            `SELECT a.status, a.template, a.title, d.is_published AS vp,
                    to_jsonb(a) -> 'v2' -> 'sa' ->> 'upload_date' AS upload,
                    ARRAY(SELECT t.slug FROM cms_article_terms x JOIN kh_terms t ON t.id = x.term_id
                           WHERE x.article_id = a.id ORDER BY x.is_primary DESC, t.slug) AS tags
               FROM cms_articles a JOIN page_drafts d ON d.id = $2 WHERE a.slug = $1`,
            [p.slug, draft.id]
          )
        ).rows[0];
        const want = [p.terms.primary, ...p.terms.secondary, ...p.terms.locations];
        const probs = [
          !after && 'read-back found nothing',
          after?.status !== 'published' && `status is ${after?.status}`,
          after?.template !== 'sa-watch' && `live template is ${after?.template}`,
          after?.title !== p.title && 'live title differs',
          !after?.vp && 'the new version is not the published one',
          after?.tags[0] !== 'straight-answers' && `primary topic is ${after?.tags[0]}`,
          after?.upload !== sa.upload_date && `live upload_date is ${after?.upload}`,
        ].filter(Boolean);
        if (probs.length) throw new Error(probs.join('; '));
        const missingTags = want.filter((t) => !after.tags.includes(t));
        const tail = `tags ${after.tags.join(', ')}${missingTags.length ? ` (NOT FOUND: ${missingTags.join(', ')})` : ''} — goes live ${when}`;
        unbind();
        unbind = null;
        if (mode === 'commit') {
          await c.query('COMMIT');
          counts.applied++;
          lines.push(`${url}: PUBLISHED "${label}" #${draft.id} — ${tail}`);
        } else {
          await c.query('ROLLBACK');
          lines.push(`${url}: WOULD publish "${label}" — ${tail} — dry run rolled back`);
        }
      } catch (err) {
        if (unbind) {
          unbind();
          unbind = null;
        }
        await c.query('ROLLBACK');
        lines.push(`${url}: FAILED, rolled back — ${err instanceof Error ? err.message : err}`);
        counts.blocked++;
      }
    }

    for (const l of lines) console.log(`  ${l}`);
    console.log('');

    // Final check (commit only): every page of the file must now be live with its own date and video.
    const unverified: string[] = [];
    if (mode === 'commit') {
      for (const p of pages) {
        const want = normalizeSa(sanitizeArticleV2Content(p.v2).sa);
        const row = (
          await c.query<{ status: string; template: string | null; upload: string | null; video: string | null; ours: boolean }>(
            `SELECT a.status, a.template,
                    to_jsonb(a) -> 'v2' -> 'sa' ->> 'upload_date' AS upload,
                    to_jsonb(a) -> 'v2' -> 'sa' ->> 'video_id' AS video,
                    EXISTS (SELECT 1 FROM page_drafts d WHERE d.page_type = 'article' AND d.page_slug = a.slug AND d.label LIKE $2) AS ours
               FROM cms_articles a WHERE a.slug = $1`,
            [p.slug, `%${LABEL}`]
          )
        ).rows[0];
        const probs = [
          !row && 'not in the database',
          row && row.status !== 'published' && `status is ${row.status}`,
          row && row.template !== 'sa-watch' && `template is ${row.template}`,
          row && !row.ours && 'no SA T-001 version (the slug belongs to another page)',
          row && row.upload !== want.upload_date && `upload_date is ${row.upload}, the file says ${want.upload_date}`,
          row && row.video !== want.video_id && `video_id is ${row.video}, the file says ${want.video_id}`,
        ].filter(Boolean);
        const at = saReleaseInstant(want.upload_date);
        if (probs.length) unverified.push(`/knowledge-hub/${p.slug}: ${probs.join('; ')}`);
        else console.log(`  VERIFIED /knowledge-hub/${p.slug} — published, video ${want.video_id}, goes live ${want.upload_date} Chicago (${at ? at.toISOString() : '?'})`);
      }
      for (const u of unverified) console.log(`  NOT LIVE AS PLANNED ${u}`);
      console.log('');
    }

    const tail = `${counts.applied} published, ${counts.already} already applied, ${counts.blocked} not applied`;
    if (counts.blocked || unverified.length) {
      verdict(SCRIPT, 'FAILED', `${tail}${unverified.length ? `, ${unverified.length} not live as planned` : ''} — every page of ${DATA} must be published with its date`);
      return 1;
    }
    if (mode !== 'commit') verdict(SCRIPT, 'NOT-APPLIED (dry run)', tail);
    else if (counts.applied) verdict(SCRIPT, 'APPLIED', `${tail}, all ${pages.length} verified`);
    else verdict(SCRIPT, 'ALREADY-APPLIED', `${tail}, all ${pages.length} verified`);
    return 0;
  } finally {
    if (unbind) unbind();
    c.release();
    await appPool.end();
  }
}

main().then(
  (code) => process.exit(code),
  (err) => {
    console.error(err);
    verdict(SCRIPT, 'FAILED', err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
);
