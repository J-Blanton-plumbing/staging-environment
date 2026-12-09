/**
 * Brief 233 (Track B, requirement 2) — every "In the Community" post moves to the E2 template.
 *
 * ── WHAT IT WRITES ───────────────────────────────────────────────────────────────────────────────────
 * For each slug in POSTS (the Track 0.1 list, Marketing 2026-12-09), ONE new version labelled
 * "Version N — In the Community E2 (Brief 233)": the content of the version it starts from, with ONLY
 *   • `template` set to 'article-e2', and
 *   • the legacy topic slug `company-news` in `terms` rewritten to `in-the-community` (Brief 233 A1).
 * Nothing else changes — title, body, image, V2 fields, related, meta are carried byte for byte, so
 * switching the post back to its previous template in /admin restores it exactly (the Brief 190 rule).
 *   • A PUBLISHED post: the version is built from its published version and PUBLISHED (createDraft +
 *     publishDraft, the app's own paths, in one bound transaction — the Brief 210/229 pattern). The
 *     previous version stays in history: republishing it is the one-click rollback (a pre-Brief 190
 *     version with no `template` key now means V1 — article-pages.ts, Brief 233).
 *   • A post that is NOT published (the Highland Park draft; locally also Deerfield/Evanston, which are
 *     published in production): the version is built from its NEWEST version and left UNPUBLISHED. It is
 *     never published here, and its text (the Highland Park `[DRAFT QUOTE]`) is not touched.
 *
 * ── GUARDS (each writes NOTHING for that post; Brief 186: content state → report + exit 0) ───────────
 *   • no cms_articles row                                         → MISSING, reported;
 *   • published, but a newer UNPUBLISHED version exists            → NOT-APPLIED (someone is editing it);
 *   • published, but no published version to build from           → NOT-APPLIED, fix in /admin;
 *   • the live row and the published version disagree on what
 *     "Save Article" writes (body, title, excerpt, image, meta)    → NOT-APPLIED (forked state);
 *   • no cms_users row                                             → NOT-APPLIED.
 * Already on E2 (published: live row AND published version; unpublished: newest version) → ALREADY-APPLIED.
 *
 * It also REPORTS (never edits) what the E2 template does with each body: an <h1> rendered as <h2>, an
 * <h1>/<h2> dropped because it only repeats the title, inline styles, tables, iframes and front-matter
 * leftovers ("---", "canonical:", "meta") — the per-post review in the Brief 233 report.
 *
 *   npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/migrate-brief-233-in-the-community-e2.ts          # dry run
 *   npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/migrate-brief-233-in-the-community-e2.ts commit   # apply
 */
import { existsSync, readFileSync } from 'fs';
import type { Pool, PoolClient } from 'pg';
import { resolveRunMode, verdict } from './lib/run-mode';

const SCRIPT = 'migrate-brief-233-in-the-community-e2';
const LABEL_TAIL = 'In the Community E2 (Brief 233)';
const TARGET = 'article-e2';
const SAVE_ARTICLE_FIELDS = ['body', 'title', 'excerpt', 'image', 'metaTitle', 'metaDescription'] as const;

/** Brief 233 Track 0.1 — the In the Community posts, in the brief's order. Keyed on slug. */
export const POSTS = [
  'evanston-animal-rescue-donation-paws-and-claws',
  'deerfield-animal-shelter-donation-orphans-of-the-storm',
  'now-serving-columbus-central-ohio',
  '2025-best-restaurants-of-evanston-curated-by-j-blanton-plumbing',
  '2025-best-restaurants-of-northbrook-curated-by-j-blanton-plumbing',
  '2025-best-home-service-companies-of-evanston-chosen-by-j-blanton-plumbing',
  'unclog-your-drain-fill-a-dogs-bowl-j-blanton-plumbing-launches-unclogs-for-dogs-charity-campaign',
  '20251-best-home-service-companies-of-northbrook-chosen-by-j-blanton-plumbing',
  'j-blanton-plumbing-opens-highland-park-office',
] as const;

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
    if (verb === 'BEGIN') return run(`SAVEPOINT b233e_${++depth}`);
    if (verb === 'COMMIT') {
      if (depth < 1) throw new Error('COMMIT without BEGIN inside the bound transaction');
      return run(`RELEASE SAVEPOINT b233e_${depth--}`);
    }
    if (verb === 'ROLLBACK') {
      if (depth < 1) return { rows: [], rowCount: 0 };
      await run(`ROLLBACK TO SAVEPOINT b233e_${depth}`);
      return run(`RELEASE SAVEPOINT b233e_${depth--}`);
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

/** `terms` with the legacy topic slug resolved (company-news → in-the-community); everything else kept. */
function migrateTerms(terms: unknown, resolve: (s: string) => string): unknown {
  if (!terms || typeof terms !== 'object' || Array.isArray(terms)) return terms;
  const t = terms as Record<string, unknown>;
  const out: Record<string, unknown> = { ...t };
  if (typeof t.primary === 'string') out.primary = resolve(t.primary);
  if (Array.isArray(t.secondary)) out.secondary = Array.from(new Set(t.secondary.map((s) => (typeof s === 'string' ? resolve(s) : s))));
  return out;
}

interface LiveRow {
  id: number;
  slug: string;
  status: string;
  template: string | null;
  title: string | null;
  excerpt: string | null;
  image: string | null;
  meta_title: string | null;
  meta_description: string | null;
  html: string | null;
}
interface VersionRow {
  id: number;
  label: string;
  is_published: boolean;
  content: Content | null;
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
  const appPool = (await import('../src/lib/db')).default as unknown as Pool;
  const { sanitizeArticleBodyHtml } = await import('../src/lib/cms/sanitize');
  const { sanitizeArticleV2Content } = await import('../src/lib/cms/article-v2-sanitize');
  const { buildV2Body } = await import('../src/lib/cms/article-v2-body');
  const { createDraft, publishDraft } = await import('../src/lib/cms/drafts');
  const { resolveTopicSlug } = await import('../src/lib/cms/kh-taxonomy-types');

  const c = await appPool.connect();
  let unbind: (() => void) | null = null;
  const lines: string[] = [];
  const notes: string[] = [];
  const counts = { applied: 0, already: 0, blocked: 0, missing: 0 };
  try {
    const author = (await c.query<{ id: number }>(`SELECT id FROM cms_users ORDER BY id LIMIT 1`)).rows[0];

    for (const slug of POSTS) {
      const live = (
        await c.query<LiveRow>(
          `SELECT id, slug, status, template, title, excerpt, image, meta_title, meta_description, body->>'html' AS html
             FROM cms_articles WHERE slug = $1`,
          [slug]
        )
      ).rows[0];
      if (!live) {
        lines.push(`/knowledge-hub/${slug}: MISSING — no cms_articles row, nothing written`);
        counts.missing++;
        continue;
      }
      const versions = (
        await c.query<VersionRow>(
          `SELECT id, label, is_published, content FROM page_drafts WHERE page_type = 'article' AND page_slug = $1 ORDER BY created_at DESC, id DESC`,
          [slug]
        )
      ).rows;
      const published = live.status === 'published';
      const pub = versions.find((v) => v.is_published);
      const newest = versions[0];

      // ── what the E2 template will do with this body (reported, never edited) ──
      const rawBody = str(live.html);
      const built = buildV2Body(sanitizeArticleBodyHtml(rawBody), (h) => h, { title: str(live.title) });
      const h1s = (rawBody.match(/<h1\b/gi) ?? []).length;
      const obs = [
        h1s && `${h1s} body <h1> → rendered as <h2>`,
        built.droppedHeadings.length && `dropped (repeats the title): ${built.droppedHeadings.map((h) => `"${h}"`).join(', ')}`,
        /\sstyle=/i.test(rawBody) && `${(rawBody.match(/\sstyle=/gi) ?? []).length} inline style attribute(s) (stripped by the sanitizer, as on V1)`,
        /<table\b/i.test(rawBody) && `${(rawBody.match(/<table\b/gi) ?? []).length} table(s)`,
        /<iframe\b/i.test(rawBody) && 'iframe(s)',
        /(^|>)\s*-{3,}\s*(<|$)|canonical\s*:|meta[_ ]?(title|description)\s*:/i.test(rawBody) && 'front-matter leftovers ("---" / canonical / meta) in the body',
        !str(live.image) && 'no hero image',
        !str(live.excerpt) && 'no excerpt',
      ].filter(Boolean);
      notes.push(`/knowledge-hub/${slug} (${live.status}, ${live.template ?? 'article'}): ${obs.length ? obs.join('; ') : 'nothing unusual'}`);

      // ── already on E2? ──
      if (published ? live.template === TARGET && str(pub?.content?.template) === TARGET : str(newest?.content?.template) === TARGET) {
        lines.push(`/knowledge-hub/${slug}: ALREADY-APPLIED (${published ? 'published on E2' : `newest version "${newest?.label}" is E2`})`);
        counts.already++;
        continue;
      }
      if (!author) {
        lines.push(`/knowledge-hub/${slug}: NOT-APPLIED — no cms_users row to attribute the version to`);
        counts.blocked++;
        continue;
      }

      let base: VersionRow | undefined;
      if (published) {
        if (!pub || !pub.content) {
          lines.push(`/knowledge-hub/${slug}: NOT-APPLIED — published, but no published version to build from (fix in /admin)`);
          counts.blocked++;
          continue;
        }
        if (newest.id !== pub.id) {
          lines.push(`/knowledge-hub/${slug}: NOT-APPLIED — a newer unpublished version ("${newest.label}") exists; someone is editing it (switch the template in /admin)`);
          counts.blocked++;
          continue;
        }
        const pc = pub.content;
        const liveFields: Record<(typeof SAVE_ARTICLE_FIELDS)[number], string> = {
          body: sanitizeArticleBodyHtml(rawBody),
          title: str(live.title),
          excerpt: str(live.excerpt),
          image: str(live.image),
          metaTitle: str(live.meta_title),
          metaDescription: str(live.meta_description),
        };
        const forked = SAVE_ARTICLE_FIELDS.filter((k) => (k === 'body' ? sanitizeArticleBodyHtml(str(pc.body)) !== liveFields.body : str(pc[k]) !== liveFields[k]));
        if (forked.length) {
          lines.push(`/knowledge-hub/${slug}: NOT-APPLIED — the live row and the published version "${pub.label}" differ in ${forked.join(', ')} (fix in /admin)`);
          counts.blocked++;
          continue;
        }
        base = pub;
      } else {
        if (!newest || !newest.content) {
          lines.push(`/knowledge-hub/${slug}: NOT-APPLIED — ${live.status}, with no version to build from (fix in /admin)`);
          counts.blocked++;
          continue;
        }
        base = newest;
      }

      const next: Content = { ...(base.content as Content), template: TARGET };
      if ('terms' in next) next.terms = migrateTerms(next.terms, resolveTopicSlug);
      if (next.v2 && typeof next.v2 === 'object') next.v2 = sanitizeArticleV2Content(next.v2);
      const label = `Version ${versions.length + 1} — ${LABEL_TAIL}`;

      await c.query('BEGIN');
      unbind = bindAppPoolToTransaction(appPool, c);
      try {
        // An editor tab holding an older version gets the normal conflict on Save.
        await c.query(`UPDATE page_drafts SET version = version + 1 WHERE page_type = 'article' AND page_slug = $1`, [slug]);
        const draft = await createDraft({ pageType: 'article', pageSlug: slug, label, content: next, createdBy: author.id });
        if (published) await publishDraft(draft.id, author.id);
        const after = (
          await c.query<{ status: string; template: string | null; vt: string | null; vp: boolean }>(
            `SELECT a.status, a.template, d.content->>'template' AS vt, d.is_published AS vp
               FROM cms_articles a JOIN page_drafts d ON d.id = $2 WHERE a.slug = $1`,
            [slug, draft.id]
          )
        ).rows[0];
        const probs = [
          !after && 'read-back found nothing',
          after?.vt !== TARGET && `the new version's template is ${after?.vt}`,
          published && after?.template !== TARGET && `live template is ${after?.template}`,
          published && after?.status !== 'published' && `status became ${after?.status}`,
          published && !after?.vp && 'the new version is not the published one',
          !published && after?.vp && 'an unpublished post got a published version',
          !published && after?.status !== live.status && `status changed to ${after?.status}`,
        ].filter(Boolean);
        if (probs.length) throw new Error(probs.join('; '));
        unbind();
        unbind = null;
        if (mode === 'commit') {
          await c.query('COMMIT');
          counts.applied++;
          lines.push(`/knowledge-hub/${slug}: ${published ? 'PUBLISHED' : 'SAVED (unpublished)'} "${label}" #${draft.id} (from "${base.label}")`);
        } else {
          await c.query('ROLLBACK');
          lines.push(`/knowledge-hub/${slug}: WOULD ${published ? 'publish' : 'save (unpublished)'} "${label}" (from "${base.label}") — dry run rolled back`);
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
    console.log('\nE2 body review (reported only; nothing in a body is edited):');
    for (const n of notes) console.log(`  ${n}`);
    console.log('');
    const tail = `${counts.applied} applied, ${counts.already} already on E2, ${counts.blocked} left for /admin, ${counts.missing} missing`;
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
