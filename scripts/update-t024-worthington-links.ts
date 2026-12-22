/**
 * T-024 — the links to the new Worthington office page from the two Columbus-area hubs, on an EXISTING
 * database (the live box). One new published version each (the previous one stays in the history):
 *   /columbus                    the communities line gains "Worthington" after "Dublin" (its last place);
 *   /columbus-german-village-oh  the FAQ "Which neighborhoods do you serve from German Village?" gains one
 *                                last sentence with the link (the FAQPage schema derives from it).
 * Approved word for word by Antonio on 2026-12-22 (ticket T-024, table C).
 *
 * Each change is made only where the live row still ends as expected; anything edited in /admin since is
 * left alone and listed. A newer unpublished version in the history blocks that page too. ALREADY-APPLIED
 * once the link is there. Read back after publishing. Exit 1 only when a write did not land. Dry run
 * unless `commit`.
 *
 *   npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/update-t024-worthington-links.ts [commit] [--changed-file <f>]
 */
import { appendFileSync, existsSync, readFileSync } from 'fs';

if (!process.env.DATABASE_URL && existsSync('.env.local')) {
  const m = readFileSync('.env.local', 'utf8').match(/^DATABASE_URL=(.*)$/m);
  if (m) process.env.DATABASE_URL = m[1].trim();
}

/* eslint-disable import/first */
import pool from '../src/lib/db';
import { createDraft, publishDraft } from '../src/lib/cms/drafts';
import { conformCityHubContent } from '../src/lib/cms/city-hubs-write';
import { CITY_HUB_TEMPLATE, type CityHubDraftContent, type CityHubStored } from '../src/lib/city-hub-cms/model';
import { authorId } from './lib/city-pages-seed';
import { resolveRunMode, announceMode, verdict } from './lib/run-mode';

const SCRIPT = 'update-t024-worthington-links';
const mode = resolveRunMode(SCRIPT, process.argv.slice(2));
const PAGE = '/worthington-oh';
const LABEL = 'Worthington office link (T-024, 2026-12)';
const GV_QUESTION = 'Which neighborhoods do you serve from German Village?';
const GV_ENDS = 'Our phone line is open 24/7 for all of them.';
const GV_SENTENCE = `If you live farther north, our [Worthington office](${PAGE}) is on North High Street.`;

type Outcome = 'loaded' | 'already' | 'would-load' | 'not-applied' | 'failed';
interface Result {
  slug: string;
  outcome: Outcome;
  detail: string;
}

/** Each edit changes `hub` in place and returns what it did, or why the page was left alone. */
const EDITS: Record<string, (hub: CityHubStored) => { done?: string; blocked?: string }> = {
  columbus(hub) {
    const last = hub.office.areas[hub.office.areas.length - 1];
    if (last?.label !== 'Dublin') return { blocked: `the communities line ends with "${last?.label ?? ''}", not "Dublin"` };
    hub.office.areas.push({ label: 'Worthington', href: PAGE });
    return { done: 'community "Worthington" added after "Dublin"' };
  },
  'columbus-german-village-oh'(hub) {
    const item = hub.faq.items.find((f) => f.q === GV_QUESTION);
    if (!item || !item.a.endsWith(GV_ENDS)) return { blocked: 'the neighborhoods FAQ is not worded as expected' };
    item.a = `${item.a} ${GV_SENTENCE}`;
    return { done: 'neighborhoods FAQ: one sentence added' };
  },
};

// JSONB sorts object keys, so every comparison is on a key-sorted copy (the Brief 225 trap).
const canon = (v: unknown): string =>
  JSON.stringify(v, (_k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => a.localeCompare(b))) : x));

async function run(slug: string, by: number, apply: boolean): Promise<Result> {
  const read = async () =>
    (
      await pool.query<{ status: string; template_type: string | null; hub: CityHubStored | null; mt: string | null; md: string | null }>(
        `SELECT status, template_type, hub_content AS hub, meta_title AS mt, meta_description AS md FROM city_pages WHERE city_slug = $1`,
        [slug]
      )
    ).rows[0];
  const row = await read();
  if (!row || row.template_type !== CITY_HUB_TEMPLATE || !row.hub || row.status !== 'published') return { slug, outcome: 'not-applied', detail: 'not a published City Hub row with hub content — left alone' };
  if (JSON.stringify(row.hub).includes(PAGE)) return { slug, outcome: 'already', detail: `already links to ${PAGE}` };
  const versions = (await pool.query<{ label: string; is_published: boolean }>(`SELECT label, is_published FROM page_drafts WHERE page_type = 'city' AND page_slug = $1 ORDER BY created_at DESC, id DESC`, [slug])).rows;
  if (versions.length && !versions[0].is_published) return { slug, outcome: 'not-applied', detail: `a newer unpublished version ("${versions[0].label}") exists — add the link in /admin` };

  const hub: CityHubStored = JSON.parse(JSON.stringify(row.hub));
  const edit = EDITS[slug](hub);
  if (!edit.done) return { slug, outcome: 'not-applied', detail: `${edit.blocked} (edited in /admin since?) — left alone` };
  const draft: CityHubDraftContent = { template: CITY_HUB_TEMPLATE, hub, metaTitle: row.mt ?? '', metaDescription: row.md ?? '' };
  const clean = conformCityHubContent(slug, draft);
  if (!apply) return { slug, outcome: 'would-load', detail: `would publish "${LABEL}": ${edit.done}` };
  const id = (await createDraft({ pageType: 'city', pageSlug: slug, label: `Version ${versions.length + 1} — ${LABEL}`, content: clean, createdBy: by, templateType: CITY_HUB_TEMPLATE })).id;
  await publishDraft(id, by);
  const after = await read();
  if (after?.status !== 'published' || canon(after.hub) !== canon(hub) || after.mt !== row.mt || after.md !== row.md) return { slug, outcome: 'failed', detail: `published version #${id}, but the live row is not the previous one plus the intended change` };
  return { slug, outcome: 'loaded', detail: `published version #${id}: ${edit.done}` };
}

async function main() {
  announceMode(SCRIPT, mode);
  const apply = mode === 'commit';
  const by = await authorId();
  // Never link to a page that isn't there (the import step before this one refused or failed).
  const page = (await pool.query<{ status: string }>(`SELECT status FROM city_pages WHERE city_slug = $1`, [PAGE.slice(1)])).rows[0];
  if (page?.status !== 'published') {
    verdict(SCRIPT, 'NOT-APPLIED (guard tripped)', `${PAGE} is not published — no link written`);
    return;
  }
  const results: Result[] = [];
  for (const slug of Object.keys(EDITS)) results.push(await run(slug, by, apply));
  for (const r of results) console.log(`  ${r.outcome.padEnd(11)} /${r.slug} — ${r.detail}`);
  const of = (o: Outcome) => results.filter((r) => r.outcome === o);
  const i = process.argv.indexOf('--changed-file');
  if (i > 0 && of('loaded').length) appendFileSync(process.argv[i + 1], of('loaded').map((r) => r.slug).join('\n') + '\n');
  if (of('failed').length) {
    process.exitCode = 1;
    verdict(SCRIPT, 'FAILED', `${of('failed').length} page(s) did not land`);
  } else if (!apply) verdict(SCRIPT, 'NOT-APPLIED (dry run)', `${of('would-load').length} page(s) would change`);
  else if (of('loaded').length) verdict(SCRIPT, 'APPLIED', `${of('loaded').length} page(s) published, ${of('not-applied').length} left alone`);
  else verdict(SCRIPT, of('not-applied').length ? 'NOT-APPLIED (guard tripped)' : 'ALREADY-APPLIED', of('not-applied').length ? 'listed above' : 'both pages already link to it');
}

main()
  .catch((e) => {
    console.error('FAILED:', e);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
