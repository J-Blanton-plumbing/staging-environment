/**
 * T-024 — add the Worthington, OH office to Global Settings as the 21st office, on an EXISTING database (the
 * live box), without touching any of the others. The Brief 227 German Village pattern.
 *
 *   - slug `worthington-oh` = the office page's own slug (footer link, homepage store locator, schema);
 *   - street "5655 N. High Street, Suite 6" (the approved page copy);
 *   - map link + coordinates = the Google listing's own (CID 606387652416717597);
 *   - NO `phone`: its page shows the Central Ohio number from Global Settings, like /columbus (Antonio,
 *     2026-12-22). The Google number lives in the page's schema and in the office finders;
 *   - NO Mainline rating source: the profile has too few reviews to show a rating.
 *
 * Selected by slug or street, NEVER by index; a record already there (also when added in /admin) is left
 * untouched: ALREADY-APPLIED. Append-only; the prior value goes to `t024_row_backup` + a JSON log. Dry run
 * unless `commit`. Exit 1 only for a code/schema fault.
 *
 *   npx ts-node --project tsconfig.scripts.json scripts/add-worthington-office.ts [commit]
 */
import { existsSync, readFileSync, mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { Pool } from 'pg';
import { resolveRunMode, announceMode, verdict } from './lib/run-mode';

const env = existsSync('.env.local') ? readFileSync('.env.local', 'utf8') : '';
const get = (k: string) => {
  if (process.env[k]) return process.env[k] as string;
  const m = env.match(new RegExp('^' + k + '=(.*)$', 'm'));
  return m ? m[1].trim() : '';
};
const pool = new Pool({
  connectionString: get('DATABASE_URL') || 'postgresql://postgres:jbp@localhost:5432/jbp_cms',
});

const SCRIPT = 'add-worthington-office';
const mode = resolveRunMode(SCRIPT);

export const WORTHINGTON_OFFICE = {
  slug: 'worthington-oh',
  name: 'Worthington',
  streetAddress: '5655 N. High Street, Suite 6',
  city: 'Worthington',
  state: 'OH',
  zip: '43085',
  mapUrl: 'https://www.google.com/maps?cid=606387652416717597',
  lat: 40.0777518,
  lng: -83.0196023,
  showInFooter: true,
};

const normSlug = (s: unknown) => (typeof s === 'string' ? s.trim().replace(/^\//, '').toLowerCase() : '');

class StopAndReport extends Error {}
function stop(msg: string): never {
  throw new StopAndReport(msg);
}

async function main() {
  const client = await pool.connect();
  try {
    announceMode(SCRIPT, mode);
    const tableExists = await client.query(`SELECT 1 FROM information_schema.tables WHERE table_name = 'global_settings'`);
    if (!tableExists.rowCount) stop('global_settings table does not exist — run migrate-global-settings.ts first.');
    const row = (
      await client.query<{ id: number; offices: unknown }>(
        `SELECT id, offices FROM global_settings WHERE id = 1`
      )
    ).rows[0];
    if (!row) stop('global_settings has no id=1 row — run migrate-global-settings.ts first.');

    const offices = Array.isArray(row.offices) ? (row.offices as Array<Record<string, unknown>>) : [];
    if (!Array.isArray(row.offices)) console.log('global_settings.offices is not an array (null/missing) — treating as empty.');

    const existing = offices.find(
      (o) =>
        normSlug(o.slug) === WORTHINGTON_OFFICE.slug ||
        (typeof o.streetAddress === 'string' && /^5655 N/i.test(o.streetAddress.trim()) && String(o.city ?? '').trim().toLowerCase() === 'worthington')
    );
    if (existing) {
      console.log('already-applied: a Worthington office already exists:', existing);
      if (existing.streetAddress !== WORTHINGTON_OFFICE.streetAddress) {
        console.log(`  NOTE: its street is "${String(existing.streetAddress)}", not "${WORTHINGTON_OFFICE.streetAddress}" — left as is (edited in /admin?).`);
      }
    } else {
      console.log(`found ${offices.length} existing office(s): ${offices.map((o) => o.slug).join(', ')}`);
      console.log('will append:', WORTHINGTON_OFFICE);
    }
    if (existing) {
      verdict(SCRIPT, 'ALREADY-APPLIED', 'Worthington office already present — left untouched');
      return;
    }
    if (mode !== 'commit') {
      console.log('\nNo changes were written. Re-run with `commit` to apply.');
      verdict(SCRIPT, 'NOT-APPLIED (dry run)');
      return;
    }

    await client.query(`
      CREATE TABLE IF NOT EXISTS t024_row_backup (
        id            SERIAL PRIMARY KEY,
        source_table  TEXT NOT NULL,
        source_id     INTEGER NOT NULL,
        reason        TEXT NOT NULL,
        row_json      JSONB NOT NULL,
        backed_up_at  TIMESTAMPTZ NOT NULL DEFAULT now()
      )`);
    const patched = [...offices, WORTHINGTON_OFFICE];
    await client.query('BEGIN');
    try {
      await client.query(
        `INSERT INTO t024_row_backup (source_table, source_id, reason, row_json) VALUES ('global_settings', $1, $2, $3)`,
        [row.id, 'offices before adding the Worthington office (T-024)', JSON.stringify({ offices: row.offices ?? [] })]
      );
      const upd = await client.query(`UPDATE global_settings SET offices = $1::jsonb WHERE id = $2`, [JSON.stringify(patched), row.id]);
      if (upd.rowCount !== 1) throw new Error(`expected to update 1 row, updated ${upd.rowCount}.`);
      await client.query('COMMIT');
    } catch (e) {
      await client.query('ROLLBACK');
      throw e;
    }

    // ── Verify (the write itself — a fault here is a code/schema fault, exit 1) ──
    const after = (
      await client.query<{ offices: Array<Record<string, unknown>> }>(
        `SELECT offices FROM global_settings WHERE id = $1`,
        [row.id]
      )
    ).rows[0];
    const list = after.offices ?? [];
    const mine = list.filter((o) => o.slug === WORTHINGTON_OFFICE.slug);
    if (mine.length !== 1 || mine[0].streetAddress !== WORTHINGTON_OFFICE.streetAddress) throw new Error('verify failed: the Worthington office did not land as written.');
    if (JSON.stringify(list.slice(0, offices.length)) !== JSON.stringify(offices)) throw new Error('verify failed: existing offices were reordered or mutated.');
    console.log(`verify: offices holds ${list.length} record(s) in order: ${list.map((o) => o.slug).join(', ')}.`);

    const dir = join(process.cwd(), 'scripts', 'backups');
    mkdirSync(dir, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const file = join(dir, `t-024-add-worthington-office-${mode}-${stamp}.json`);
    writeFileSync(file, JSON.stringify({ mode, generated: stamp, before: { offices }, after: { offices: list } }, null, 2));
    console.log(`log: ${file}`);
    verdict(SCRIPT, 'APPLIED', `Worthington office appended (${list.length} offices)`);
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((e) => {
  if (e instanceof StopAndReport) {
    console.log('\n' + '!'.repeat(72));
    console.log('T-024 OFFICE — STOPPED, NOTHING WRITTEN');
    console.log(e.message);
    console.log('This is a data condition that needs a human decision, not a deploy failure.');
    console.log('!'.repeat(72) + '\n');
    verdict(SCRIPT, 'NOT-APPLIED (guard tripped)', e.message.split('.')[0]);
    return;
  }
  console.error('FAILED:', e);
  process.exitCode = 1;
});
