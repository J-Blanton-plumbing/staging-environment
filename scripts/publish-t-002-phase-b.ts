/**
 * T-002 (Knowledge Hub, phase B) — publishes the 3 Seasonal guides (P2) and the 4 Straight Answers
 * watch pages, and switches "Show in Google" on for the Seasonal and Straight Answers topics.
 *
 * Content: scripts/data/t-002-phase-b.json, extracted from the approved prototypes by
 * scripts/dev/t-002-extract.mjs (nothing is written by hand here). Marketing asked for every page
 * to go live PUBLISHED with the deploy, production included (ticket T-002, 2026-12-10).
 *
 * Per page (keyed on slug), one transaction, through the app's own createDraft + publishDraft:
 *   • create: true  — no row yet → a draft row is inserted, then "Version 1 — <LABEL>" is published.
 *     A row that already exists WITHOUT a T-002 version is left alone (NOT-APPLIED: the slug is taken).
 *   • create: false — the existing post is REPLACED in its URL: "Version N — <LABEL>" is created from
 *     the JSON and published. Every earlier version stays in history (republishing one in /admin is
 *     the rollback), including a newer unpublished one (the Brief 213 rewrite of "5 Signs", which the
 *     ticket discards). A missing row → MISSING, nothing written.
 *   • Any version of the slug whose label ends with <LABEL> → ALREADY-APPLIED, for good: later edits
 *     in /admin are never overwritten by a redeploy.
 * "Show in Google" (kh_terms.indexable) is switched on only in a run that published something, so a
 * later choice in /admin is not undone by the next deploy.
 *
 * POST-swap only (the build being replaced has no "More Straight Answers" merge and no P2 date rule).
 * Content state never fails a deploy: exit 1 only for a code fault.
 *
 *   npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/publish-t-002-phase-b.ts          # dry run
 *   npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/publish-t-002-phase-b.ts commit   # apply
 */
import { existsSync, readFileSync } from 'fs';
import type { Pool, PoolClient } from 'pg';
import { resolveRunMode, verdict } from './lib/run-mode';

const SCRIPT = 'publish-t-002-phase-b';
const LABEL = 'Phase B (T-002)';
const DATA = 'scripts/data/t-002-phase-b.json';
const TOPICS_TO_INDEX = ['seasonal', 'straight-answers'];

const env = existsSync('.env.local') ? readFileSync('.env.local', 'utf8') : '';
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = (env.match(/^DATABASE_URL=(.*)$/m) || [])[1]?.trim() || 'postgresql://postgres:jbp@localhost:5432/jbp_cms';
}

interface Page {
  slug: string;
  create: boolean;
  template: 'article-p2' | 'sa-watch';
  title: string;
  excerpt: string;
  body: string;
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
    if (verb === 'BEGIN') return run(`SAVEPOINT t002_${++depth}`);
    if (verb === 'COMMIT') {
      if (depth < 1) throw new Error('COMMIT without BEGIN inside the bound transaction');
      return run(`RELEASE SAVEPOINT t002_${depth--}`);
    }
    if (verb === 'ROLLBACK') {
      if (depth < 1) return { rows: [], rowCount: 0 };
      await run(`ROLLBACK TO SAVEPOINT t002_${depth}`);
      return run(`RELEASE SAVEPOINT t002_${depth--}`);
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
  console.log(`${SCRIPT} — ${mode === 'commit' ? 'COMMIT' : 'DRY RUN (each write runs, then is rolled back)'} — database host ${host}\n`);
  if (!existsSync(DATA)) {
    verdict(SCRIPT, 'NOT-APPLIED (guard tripped)', `${DATA} not found`);
    return 0;
  }
  const pages = (JSON.parse(readFileSync(DATA, 'utf8')) as { pages: Page[] }).pages;

  const appPool = (await import('../src/lib/db')).default as unknown as Pool;
  const { sanitizeArticleBodyHtml } = await import('../src/lib/cms/sanitize');
  const { sanitizeArticleV2Content } = await import('../src/lib/cms/article-v2-sanitize');
  const { createDraft, publishDraft } = await import('../src/lib/cms/drafts');

  const c = await appPool.connect();
  let unbind: (() => void) | null = null;
  const lines: string[] = [];
  const counts = { applied: 0, already: 0, blocked: 0, missing: 0 };
  try {
    const author = (await c.query<{ id: number }>(`SELECT id FROM cms_users ORDER BY id LIMIT 1`)).rows[0];

    for (const p of pages) {
      const url = `/knowledge-hub/${p.slug}`;
      const live = (await c.query<{ id: number; status: string }>(`SELECT id, status FROM cms_articles WHERE slug = $1`, [p.slug])).rows[0];
      const versions = (
        await c.query<{ label: string }>(`SELECT label FROM page_drafts WHERE page_type = 'article' AND page_slug = $1`, [p.slug])
      ).rows;
      if (versions.some((v) => v.label.endsWith(LABEL))) {
        lines.push(`${url}: ALREADY-APPLIED`);
        counts.already++;
        continue;
      }
      if (!author) {
        lines.push(`${url}: NOT-APPLIED — no cms_users row to attribute the version to`);
        counts.blocked++;
        continue;
      }
      if (p.create && live) {
        lines.push(`${url}: NOT-APPLIED — the slug already exists (id ${live.id}, ${live.status}) and is not a T-002 page; nothing written`);
        counts.blocked++;
        continue;
      }
      if (!p.create && !live) {
        lines.push(`${url}: MISSING — no cms_articles row to replace, nothing written`);
        counts.missing++;
        continue;
      }

      const content = {
        title: p.title,
        excerpt: p.excerpt,
        body: sanitizeArticleBodyHtml(p.body),
        image: p.image,
        terms: p.terms,
        related: p.related,
        template: p.template,
        v2: sanitizeArticleV2Content(p.v2),
        metaTitle: p.metaTitle,
        metaDescription: p.metaDescription,
      };
      const label = `Version ${versions.length + 1} — ${LABEL}`;

      await c.query('BEGIN');
      unbind = bindAppPoolToTransaction(appPool, c);
      try {
        if (!live) {
          await c.query(
            `INSERT INTO cms_articles (slug, title, excerpt, body, image, status, created_by, updated_by, updated_at)
             VALUES ($1, $2, '', $3, '', 'draft', $4, $4, NOW())`,
            [p.slug, p.title, JSON.stringify({ html: '' }), author.id]
          );
        } else {
          // An editor tab holding an older version gets the normal conflict on Save.
          await c.query(`UPDATE page_drafts SET version = version + 1 WHERE page_type = 'article' AND page_slug = $1`, [p.slug]);
        }
        const draft = await createDraft({ pageType: 'article', pageSlug: p.slug, label, content, createdBy: author.id });
        await publishDraft(draft.id, author.id);
        const after = (
          await c.query<{ status: string; template: string | null; title: string; image: string | null; vp: boolean; tags: string[]; related: number }>(
            `SELECT a.status, a.template, a.title, a.image, d.is_published AS vp,
                    ARRAY(SELECT t.slug FROM cms_article_terms x JOIN kh_terms t ON t.id = x.term_id
                           WHERE x.article_id = a.id ORDER BY x.is_primary DESC, t.slug) AS tags,
                    (SELECT count(*)::int FROM cms_article_related r WHERE r.article_id = a.id) AS related
               FROM cms_articles a JOIN page_drafts d ON d.id = $2 WHERE a.slug = $1`,
            [p.slug, draft.id]
          )
        ).rows[0];
        const want = [p.terms.primary, ...p.terms.secondary, ...p.terms.locations];
        const probs = [
          !after && 'read-back found nothing',
          after?.status !== 'published' && `status is ${after?.status}`,
          after?.template !== p.template && `live template is ${after?.template}`,
          after?.title !== p.title && 'live title differs',
          !after?.vp && 'the new version is not the published one',
          after?.tags[0] !== p.terms.primary && `primary topic is ${after?.tags[0]}`,
        ].filter(Boolean);
        if (probs.length) throw new Error(probs.join('; '));
        const missingTags = want.filter((t) => !after.tags.includes(t));
        const tail =
          `tags ${after.tags.join(', ')}${missingTags.length ? ` (NOT FOUND: ${missingTags.join(', ')})` : ''}` +
          (p.related.length ? `, related ${after.related}/${p.related.length}` : '');
        unbind();
        unbind = null;
        if (mode === 'commit') {
          await c.query('COMMIT');
          counts.applied++;
          lines.push(`${url}: PUBLISHED "${label}" #${draft.id} (${live ? 'replaced' : 'new'}, ${p.template}) — ${tail}`);
        } else {
          await c.query('ROLLBACK');
          lines.push(`${url}: WOULD publish "${label}" (${live ? 'replace' : 'new'}, ${p.template}) — ${tail} — dry run rolled back`);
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

    // "Show in Google" for the two topics — only in a run that published something.
    if (mode === 'commit' && counts.applied) {
      const r = await c.query<{ slug: string }>(
        `UPDATE kh_terms SET indexable = TRUE, updated_at = NOW() WHERE type = 'topic' AND slug = ANY($1) AND indexable = FALSE RETURNING slug`,
        [TOPICS_TO_INDEX]
      );
      lines.push(`topics: "Show in Google" switched on for ${r.rows.map((x) => x.slug).join(', ') || '(already on)'}`);
    } else if (mode !== 'commit') {
      lines.push(`topics: would switch "Show in Google" on for ${TOPICS_TO_INDEX.join(', ')} (only when something is published)`);
    }

    for (const l of lines) console.log(`  ${l}`);
    console.log('');
    const tail = `${counts.applied} published, ${counts.already} already applied, ${counts.blocked} not applied, ${counts.missing} missing`;
    if (mode !== 'commit') verdict(SCRIPT, 'NOT-APPLIED (dry run)', tail);
    else if (counts.applied) verdict(SCRIPT, 'APPLIED', tail);
    else if (counts.blocked || counts.missing) verdict(SCRIPT, 'NOT-APPLIED (guard tripped)', tail);
    else verdict(SCRIPT, 'ALREADY-APPLIED', tail);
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
