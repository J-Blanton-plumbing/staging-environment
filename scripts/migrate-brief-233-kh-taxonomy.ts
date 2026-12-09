/**
 * Brief 233 (Track A) — Knowledge Hub taxonomy: rename + two new topics + the
 * "Show in topic filter" switch.
 *
 *   A1  RENAME the topic row "Company News" (company-news) IN PLACE to
 *       "In the Community" (in-the-community) — an UPDATE on the same id, so its
 *       cms_article_terms rows, intro, switches and sort order all carry over.
 *   A2  kh_terms.show_in_filter BOOLEAN NOT NULL DEFAULT true (additive; every
 *       existing topic keeps today's filter row), then INSERT-ONLY the topics
 *       Seasonal (seasonal) and Straight Answers (straight-answers) with
 *       indexable = false and show_in_filter = false (Marketing decisions 4 + 5).
 *       ON CONFLICT DO NOTHING: an admin's later switch is never overwritten.
 *
 * ── ORDER IN deploy.sh (the resurrection trap) ───────────────────────────────
 * This script MUST run BEFORE scripts/migrate-brief-187-kh-taxonomy.ts. The 187
 * seed runs on every deploy and inserts KH_TOPIC_SEED with ON CONFLICT DO
 * NOTHING; KH_TOPIC_SEED now carries `in-the-community`, so once this rename has
 * run the 187 seed finds the row and inserts nothing. (Had the 187 seed run
 * first on a database that still held company-news, it would have created an
 * EMPTY in-the-community row and this rename would then hit the unique key —
 * reported below as a CONFLICT, never "fixed" by deleting anything.)
 *
 * ── STATES (Brief 186: content state → report + exit 0) ──────────────────────
 *   no kh_terms table         NOT-APPLIED (a fresh database: the 187 migration
 *                             that follows creates the table and seeds the
 *                             new slugs directly, so there is nothing to rename)
 *   company-news only         rename it
 *   in-the-community only     ALREADY-APPLIED for the rename
 *   both rows present         CONFLICT: nothing renamed, both listed with their
 *                             article counts — a person decides (exit 0)
 *   neither                   nothing to rename (reported)
 * Exits non-zero only on an SQL/schema fault.
 *
 *   npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
 *     scripts/migrate-brief-233-kh-taxonomy.ts --dry-run     (default when run by hand)
 *   npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register \
 *     scripts/migrate-brief-233-kh-taxonomy.ts commit
 */
import { existsSync, readFileSync } from 'fs';
import { Pool, PoolClient } from 'pg';
import { announceMode, resolveRunMode, verdict } from './lib/run-mode';
import {
  KH_TOPIC_IN_THE_COMMUNITY,
  KH_TOPIC_SEASONAL,
  KH_TOPIC_SEED,
  KH_TOPIC_STRAIGHT_ANSWERS,
} from '../src/lib/cms/kh-taxonomy-types';

const SCRIPT = 'migrate-brief-233-kh-taxonomy';
const OLD_SLUG = 'company-news';
const NEW_SLUG = KH_TOPIC_IN_THE_COMMUNITY;
const NEW_NAME = KH_TOPIC_SEED.find((t) => t.slug === NEW_SLUG)!.name;
const NEW_TOPICS = [KH_TOPIC_SEASONAL, KH_TOPIC_STRAIGHT_ANSWERS].map((slug) => KH_TOPIC_SEED.find((t) => t.slug === slug)!);

const env = existsSync('.env.local') ? readFileSync('.env.local', 'utf8') : '';
const get = (k: string) =>
  process.env[k] || (env.match(new RegExp('^' + k + '=(.*)$', 'm')) || [])[1]?.trim() || '';
const pool = new Pool({
  connectionString: get('DATABASE_URL') || 'postgresql://postgres:jbp@localhost:5432/jbp_cms',
});

type TopicRow = { id: number; slug: string; name: string; indexable: boolean; sort_order: number; articles: string };

async function topic(c: PoolClient, slug: string): Promise<TopicRow | null> {
  const r = await c.query<TopicRow>(
    `SELECT t.id, t.slug, t.name, t.indexable, t.sort_order,
            (SELECT count(*) FROM cms_article_terms x WHERE x.term_id = t.id) AS articles
       FROM kh_terms t WHERE t.type = 'topic' AND t.slug = $1`,
    [slug]
  );
  return r.rows[0] ?? null;
}

async function main() {
  const mode = resolveRunMode(SCRIPT);
  announceMode(SCRIPT, mode);
  try {
    const u = new URL(get('DATABASE_URL') || 'postgresql://localhost/jbp_cms');
    console.log(`DATABASE_URL host: ${u.host}${u.pathname}\n`);
  } catch {
    console.log('DATABASE_URL host: (unparseable)\n');
  }

  const c = await pool.connect();
  try {
    const exists = (await c.query(`SELECT to_regclass('kh_terms') AS t`)).rows[0].t !== null;
    if (!exists) {
      console.log('kh_terms does not exist yet — a fresh database. The Brief 187 migration that runs next');
      console.log('creates it and seeds In the Community / Seasonal / Straight Answers directly.');
      verdict(SCRIPT, 'NOT-APPLIED (guard tripped)', 'no kh_terms table (fresh database) — nothing to rename');
      return;
    }

    await c.query('BEGIN');
    const changes: string[] = [];

    // ── A2 schema: the switch (additive) ──
    const hadCol =
      (
        await c.query(
          `SELECT 1 FROM information_schema.columns WHERE table_name = 'kh_terms' AND column_name = 'show_in_filter'`
        )
      ).rowCount === 1;
    if (!hadCol) {
      await c.query(`ALTER TABLE kh_terms ADD COLUMN IF NOT EXISTS show_in_filter BOOLEAN NOT NULL DEFAULT true`);
      changes.push('+ kh_terms.show_in_filter (BOOLEAN NOT NULL DEFAULT true) — every existing topic = true');
    }
    console.log(`── Schema ──\n  ${hadCol ? '=' : '+'} kh_terms.show_in_filter`);

    // ── A1 rename ──
    const oldRow = await topic(c, OLD_SLUG);
    const newRow = await topic(c, NEW_SLUG);
    console.log('\n── A1 rename: Company News → In the Community ──');
    let renameState: 'renamed' | 'already' | 'conflict' | 'none';
    if (oldRow && newRow) {
      renameState = 'conflict';
      console.log(`  !!!! CONFLICT: both topics exist — nothing renamed, nothing deleted.`);
      console.log(`       ${OLD_SLUG} (id ${oldRow.id}, "${oldRow.name}", ${oldRow.articles} article tag(s))`);
      console.log(`       ${NEW_SLUG} (id ${newRow.id}, "${newRow.name}", ${newRow.articles} article tag(s))`);
      console.log('       A person decides which row survives. (Did the 187 seed run before this script?)');
    } else if (oldRow) {
      renameState = 'renamed';
      await c.query(
        `UPDATE kh_terms SET name = $2, slug = $3, updated_at = NOW() WHERE id = $1`,
        [oldRow.id, NEW_NAME, NEW_SLUG]
      );
      changes.push(`~ topic id ${oldRow.id}: "${oldRow.name}" (${OLD_SLUG}) → "${NEW_NAME}" (${NEW_SLUG}); ${oldRow.articles} article tag(s), sort ${oldRow.sort_order}, indexable ${oldRow.indexable} carried over`);
      console.log(`  ~ id ${oldRow.id}: "${oldRow.name}" / ${OLD_SLUG} → "${NEW_NAME}" / ${NEW_SLUG} (${oldRow.articles} article tag(s) keep the same term id)`);
    } else if (newRow) {
      renameState = 'already';
      console.log(`  = already renamed: id ${newRow.id} "${newRow.name}" / ${NEW_SLUG} (${newRow.articles} article tag(s))`);
    } else {
      renameState = 'none';
      console.log(`  (neither ${OLD_SLUG} nor ${NEW_SLUG} exists — the 187 seed that follows inserts ${NEW_SLUG})`);
    }

    // ── A2 new topics (insert-only) ──
    console.log('\n── A2 new topics (insert-only; noindex, out of the filter row) ──');
    const maxSort = Number((await c.query(`SELECT COALESCE(MAX(sort_order), 0) AS n FROM kh_terms WHERE type = 'topic'`)).rows[0].n);
    let next = maxSort;
    for (const t of NEW_TOPICS) {
      const r = await c.query(
        `INSERT INTO kh_terms (type, slug, name, parent_id, registry_slug, indexable, sort_order, show_in_filter)
         VALUES ('topic', $1, $2, NULL, NULL, $3, $4, $5)
         ON CONFLICT (type, slug) DO NOTHING
         RETURNING id`,
        [t.slug, t.name, t.indexable ?? false, next + 1, t.showInFilter ?? false]
      );
      if (r.rows[0]) {
        next++;
        changes.push(`+ topic "${t.name}" (${t.slug}) id ${r.rows[0].id}: indexable false, show_in_filter false, sort ${next}`);
        console.log(`  + ${t.slug} (id ${r.rows[0].id}, sort ${next}, indexable false, show_in_filter false)`);
      } else {
        const ex = await c.query(`SELECT id, indexable, show_in_filter FROM kh_terms WHERE type = 'topic' AND slug = $1`, [t.slug]);
        console.log(`  = ${t.slug} exists (id ${ex.rows[0].id}, indexable ${ex.rows[0].indexable}, show_in_filter ${ex.rows[0].show_in_filter}) — left as is`);
      }
    }

    // ── Read back ──
    const topics = await c.query<{ slug: string; name: string; indexable: boolean; show_in_filter: boolean; sort_order: number }>(
      `SELECT slug, name, indexable, show_in_filter, sort_order FROM kh_terms WHERE type = 'topic' ORDER BY sort_order, name`
    );
    console.log('\n── Topics now ──');
    for (const t of topics.rows) {
      console.log(`  ${String(t.sort_order).padStart(2)}  ${t.slug.padEnd(18)} ${t.name.padEnd(18)} indexable=${t.indexable} filter=${t.show_in_filter}`);
    }

    if (mode === 'dry') {
      await c.query('ROLLBACK');
      console.log(`\n${changes.length ? changes.map((x) => '  would ' + x).join('\n') : '  nothing to change'}`);
      verdict(SCRIPT, 'NOT-APPLIED (dry run)', `${changes.length} change(s) previewed; rename: ${renameState}`);
      return;
    }
    await c.query('COMMIT');
    if (changes.length === 0) {
      verdict(SCRIPT, 'ALREADY-APPLIED', `rename: ${renameState}; new topics and switch already present`);
    } else {
      console.log(`\n${changes.map((x) => '  ' + x).join('\n')}`);
      verdict(SCRIPT, 'APPLIED', `${changes.length} change(s); rename: ${renameState}`);
    }
  } catch (err) {
    await c.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    c.release();
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err);
  verdict(SCRIPT, 'FAILED', err instanceof Error ? err.message : String(err));
  process.exit(1);
});
