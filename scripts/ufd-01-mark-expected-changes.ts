/**
 * UFD-01 — tell the two live checks that the campaign bar / Bathrooms card change these pages ON PURPOSE.
 *
 * deploy.sh runs this right after it snapshots the STILL-LIVE build (before the swap). The post-deploy health
 * check (scripts/check-city-pages-live.mjs, scripts/check-sewer-v2-live.mjs) fails a page whose markup changed
 * across the swap unless the deploy declared it — so a deploy that adds (or, when the campaign ends, removes)
 * the bar would otherwise turn red for a change that is exactly what shipped.
 *
 * Idempotent and self-limiting: a page is declared only when the OLD build and the NEW code disagree about the
 * bar. The old build is asked over HTTP (it is the live site the snapshot was just taken from); the new code's
 * answer is the master switch in src/lib/ufd.ts. Same state on both sides → nothing is written, so a later
 * deploy never lists an unchanged page (the sewer check fails on "listed as changed, but unchanged").
 * Never fatal: an unreachable page is logged and skipped.
 */
import fs from 'fs';
import path from 'path';
import { CITY_PAGE_BATCH_CITIES } from '@/lib/city-batches';
import { PILOT_HUBS } from '@/lib/city-pruning/pilot-pages';
import { UFD_BANNER_ENABLED, UFD_BATHROOMS_CARD_ENABLED } from '@/lib/ufd';

const BASE = process.env.UFD_CHECK_BASE || 'http://localhost:3000';
const CITY_DIR = '.city-pages-snapshot';
const SEWER_DIR = '.sewer-v2-snapshot';

async function oldBuildState(p: string): Promise<{ bar: boolean; card: boolean } | null> {
  try {
    const r = await fetch(`${BASE}${p}`, { redirect: 'follow' });
    if (!r.ok) return null;
    const html = await r.text();
    return { bar: html.includes('ufd-a"'), card: html.includes('bath-b"') };
  } catch {
    return null;
  }
}

function append(dir: string, lines: string[]): void {
  if (!lines.length) return;
  fs.mkdirSync(dir, { recursive: true });
  fs.appendFileSync(path.join(dir, 'changed.txt'), lines.join('\n') + '\n');
}

async function main() {
  const hubs = [...new Set([...CITY_PAGE_BATCH_CITIES.filter((c) => !(c in PILOT_HUBS || ['mokena', 'tinley-park', 'skokie'].includes(c))), ...Object.keys(PILOT_HUBS)])];
  const cities: string[] = [];
  for (const slug of hubs) {
    const old = await oldBuildState(`/${slug}`);
    if (!old) { console.log(`UFD-01: /${slug} unreachable on the live build, skipped`); continue; }
    // The v7 pilot hubs (Mokena / Tinley Park / Skokie) and German Village carry the bar only, never the card.
    const cardMatters = !(slug in PILOT_HUBS) && slug !== 'columbus-german-village-oh';
    if (old.bar !== UFD_BANNER_ENABLED || (cardMatters && old.card !== UFD_BATHROOMS_CARD_ENABLED)) cities.push(slug);
  }
  append(CITY_DIR, cities);
  console.log(`UFD-01: ${cities.length} city hub(s) declared as expected to change: ${cities.join(', ') || '(none)'}`);

  const sewer = await oldBuildState('/services/sewer');
  if (sewer && sewer.bar !== UFD_BANNER_ENABLED) {
    append(SEWER_DIR, ['/services/sewer']);
    console.log('UFD-01: /services/sewer declared as expected to change');
  } else console.log('UFD-01: /services/sewer unchanged by this deploy');
}

main().catch((e) => console.log(`UFD-01: could not mark expected changes (${e instanceof Error ? e.message : e}) - not fatal`));
