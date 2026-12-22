/**
 * T-024 — one internal link in the Knowledge Hub article about older homes: the first word of the Worthington
 * section ("Worthington has two kinds of older homes.") links to the new office page /worthington-oh. No
 * word changes. The Brief 229 article pattern (update-brief-229-columbus-address-articles.ts): one new
 * published version through createDraft + publishDraft in one transaction; a newer unpublished version, a
 * live row that differs from the published version, or an edited sentence leaves the article alone (exit 0).
 * ALREADY-APPLIED once the link is there. Runs post-swap in deploy.sh, when the page it links to exists.
 *
 *   npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/update-t024-worthington-article-link.ts [commit]
 */
import { existsSync, readFileSync } from 'fs';
import type { Pool, PoolClient } from 'pg';
import { resolveRunMode, verdict } from './lib/run-mode';

const SCRIPT = 'update-t024-worthington-article-link';
const LABEL = 'Worthington office link (T-024, 2026-12)';
const SLUG = 'old-house-plumbing-problems-grandview-worthington-german-village';
const OLD = '<p>Worthington has two kinds of older homes.';
const NEW = '<p><a href="/worthington-oh" rel="noopener noreferrer">Worthington</a> has two kinds of older homes.';
const SAVE_ARTICLE_FIELDS = ['body', 'title', 'excerpt', 'image', 'metaTitle', 'metaDescription'] as const;

const env = existsSync('.env.local') ? readFileSync('.env.local', 'utf8') : '';
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = (env.match(/^DATABASE_URL=(.*)$/m) || [])[1]?.trim() || 'postgresql://postgres:jbp@localhost:5432/jbp_cms';
}

type Content = Record<string, unknown>;
const str = (x: unknown) => (typeof x === 'string' ? x : x == null ? '' : String(x));
/** The Brief 210 binding: the app pool's BEGIN/COMMIT/ROLLBACK become savepoints on OUR client. */
function bindAppPoolToTransaction(appPool: Pool, client: PoolClient): () => void {
  let depth = 0;
  const run = (text: unknown, values?: unknown) => (client.query as (t: unknown, v?: unknown) => Promise<unknown>).call(client, text, values);
  const query = async (text: unknown, values?: unknown) => {
    const verb = typeof text === 'string' ? text.trim().toUpperCase() : '';
    if (verb === 'BEGIN') return run(`SAVEPOINT t024_${++depth}`);
    if (verb === 'COMMIT') {
      if (depth < 1) throw new Error('COMMIT without BEGIN inside the bound transaction');
      return run(`RELEASE SAVEPOINT t024_${depth--}`);
    }
    if (verb === 'ROLLBACK') {
      if (depth < 1) return { rows: [], rowCount: 0 };
      await run(`ROLLBACK TO SAVEPOINT t024_${depth}`);
      return run(`RELEASE SAVEPOINT t024_${depth--}`);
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

interface LiveRow {
  id: number;
  slug: string;
  status: string;
  title: string | null;
  excerpt: string | null;
  image: string | null;
  meta_title: string | null;
  meta_description: string | null;
  html: string | null;
  v2: unknown;
}
interface VersionRow {
  id: number;
  label: string;
  is_published: boolean;
  content: Content | null;
}

async function main(): Promise<number> {
  const mode = resolveRunMode(SCRIPT);
  console.log(`${SCRIPT} — ${mode === 'commit' ? 'COMMIT' : 'DRY RUN (each publish runs, then is rolled back)'}\n`);
  const appPool = (await import('../src/lib/db')).default as unknown as Pool;
  const { sanitizeArticleBodyHtml } = await import('../src/lib/cms/sanitize');
  const { createDraft, publishDraft } = await import('../src/lib/cms/drafts');

  const c = await appPool.connect();
  let unbind: (() => void) | null = null;
  const lines: string[] = [];
  let applied = 0;
  let blocked = 0;
  try {
    const page = (await c.query<{ status: string }>(`SELECT status FROM city_pages WHERE city_slug = 'worthington-oh'`)).rows[0];
    if (page?.status !== 'published') {
      verdict(SCRIPT, 'NOT-APPLIED (guard tripped)', '/worthington-oh is not published — no link written');
      return 0;
    }
    const slugs = [SLUG];
    const author = (await c.query<{ id: number }>(`SELECT id FROM cms_users ORDER BY id LIMIT 1`)).rows[0];
    if (!author) {
      verdict(SCRIPT, 'NOT-APPLIED (no CMS user)', 'no cms_users row to attribute the versions to — nothing written');
      return 0;
    }

    for (const slug of slugs) {
      const live = (
        await c.query<LiveRow>(
          `SELECT id, slug, status, title, excerpt, image, meta_title, meta_description, body->>'html' AS html, v2 FROM cms_articles WHERE slug = $1`,
          [slug]
        )
      ).rows[0];
      if (!live) {
        lines.push(`/knowledge-hub/${slug}: no cms_articles row — left alone`);
        blocked++;
        continue;
      }
      if (live.status !== 'published') {
        lines.push(`/knowledge-hub/${slug}: ${live.status}, not public — left alone`);
        blocked++;
        continue;
      }
      if ((live.html ?? '').includes('href="/worthington-oh"')) {
        lines.push(`/knowledge-hub/${slug}: already links to /worthington-oh`);
        continue;
      }
      const versions = (
        await c.query<VersionRow>(
          `SELECT id, label, is_published, content FROM page_drafts WHERE page_type = 'article' AND page_slug = $1 ORDER BY created_at DESC, id DESC`,
          [slug]
        )
      ).rows;
      const pub = versions.find((v) => v.is_published);
      const newest = versions[0];
      if (!pub || !pub.content) {
        lines.push(`/knowledge-hub/${slug}: published but has no published version to build from — NOT-APPLIED, fix in /admin`);
        blocked++;
        continue;
      }
      if (newest.id !== pub.id) {
        lines.push(`/knowledge-hub/${slug}: a newer unpublished version ("${newest.label}") exists — NOT-APPLIED, add the link in /admin (someone is editing it)`);
        blocked++;
        continue;
      }
      const pc = pub.content;
      const liveFields: Record<(typeof SAVE_ARTICLE_FIELDS)[number], string> = {
        body: sanitizeArticleBodyHtml(live.html ?? ''),
        title: str(live.title),
        excerpt: str(live.excerpt),
        image: str(live.image),
        metaTitle: str(live.meta_title),
        metaDescription: str(live.meta_description),
      };
      const forked = SAVE_ARTICLE_FIELDS.filter((k) => (k === 'body' ? sanitizeArticleBodyHtml(str(pc.body)) !== liveFields.body : str(pc[k]) !== liveFields[k]));
      if (forked.length) {
        lines.push(`/knowledge-hub/${slug}: the live row and the published version "${pub.label}" differ in ${forked.join(', ')} — NOT-APPLIED, fix in /admin`);
        blocked++;
        continue;
      }
      const body = str(pc.body);
      if (body.split(OLD).length !== 2) {
        lines.push(`/knowledge-hub/${slug}: the Worthington sentence is not there exactly once (edited in /admin since?) — left alone`);
        blocked++;
        continue;
      }
      const next: Content = { ...pc, body: sanitizeArticleBodyHtml(body.replace(OLD, NEW)) };

      await c.query('BEGIN');
      unbind = bindAppPoolToTransaction(appPool, c);
      try {
        // An editor tab holding an older version gets the normal conflict on Save.
        await c.query(`UPDATE page_drafts SET version = version + 1 WHERE page_type = 'article' AND page_slug = $1`, [slug]);
        const draft = await createDraft({ pageType: 'article', pageSlug: slug, label: LABEL, content: next, createdBy: author.id });
        await publishDraft(draft.id, author.id);
        const after = (
          await c.query<{ status: string; html: string; pubv: string }>(
            `SELECT a.status, a.body->>'html' AS html,
                    (SELECT content->>'body' FROM page_drafts WHERE page_type = 'article' AND page_slug = a.slug AND is_published) AS pubv
               FROM cms_articles a WHERE a.slug = $1`,
            [slug]
          )
        ).rows[0];
        const probs = [
          after?.status !== 'published' && `status ${after?.status}`,
          (after?.html ?? '').replace(NEW, OLD) !== live.html && 'the live body changed beyond the link',
          !(after?.html ?? '').includes(NEW) && 'the live body lacks the link',
          !(after?.pubv ?? '').includes(NEW) && 'the published version lacks the link',
        ].filter(Boolean);
        if (probs.length) throw new Error(probs.join('; '));
        unbind();
        unbind = null;
        if (mode === 'commit') {
          await c.query('COMMIT');
          applied++;
          lines.push(`/knowledge-hub/${slug}: published "${LABEL}" #${draft.id}`);
        } else {
          await c.query('ROLLBACK');
          lines.push(`/knowledge-hub/${slug}: WOULD publish "${LABEL}" — dry run rolled back`);
        }
      } catch (err) {
        if (unbind) {
          unbind();
          unbind = null;
        }
        await c.query('ROLLBACK');
        lines.push(`/knowledge-hub/${slug}: FAILED, rolled back — ${err instanceof Error ? err.message : err}`);
        for (const l of lines) console.log(`  ${l}`);
        verdict(SCRIPT, 'FAILED (publish)', `/knowledge-hub/${slug}: ${err instanceof Error ? err.message : err}`);
        return 0;
      }
    }
    for (const l of lines) console.log(`  ${l}`);
    if (mode !== 'commit') verdict(SCRIPT, 'NOT-APPLIED (dry run)', `${slugs.length} article(s) checked`);
    else if (applied) verdict(SCRIPT, 'APPLIED', `${applied} article(s) republished, ${blocked} left for /admin`);
    else if (blocked) verdict(SCRIPT, 'NOT-APPLIED (guard tripped)', `${blocked} article(s) left for /admin`);
    else verdict(SCRIPT, 'ALREADY-APPLIED', 'the article already links to /worthington-oh');
    return 0;
  } finally {
    if (unbind) unbind();
    c.release();
  }
}

main()
  .then((code) => {
    process.exitCode = code;
  })
  .catch((err) => {
    console.error(`\n!!!! ${SCRIPT} crashed:`, err);
    verdict(SCRIPT, 'FAILED', err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  })
  .finally(async () => {
    const appPool = (await import('../src/lib/db')).default as unknown as Pool;
    await appPool.end();
  });
