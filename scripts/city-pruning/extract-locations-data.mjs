#!/usr/bin/env node
/**
 * Brief 229 (Track D) — extracts the /locations, /locations/illinois and /locations/ohio DATA from the
 * package's approved prototypes into src/lib/city-pruning/locations-data.json:
 *
 *   offices  the finder rows (`OFF`): name, state, key, hub URL, phone, lat, lng, city, GBP address
 *   towns    the finder's town index (`TOWNS`): name, state, office key, tier, Tier 3 page
 *   zips     the finder's ZIP index (`ZIP`)
 *   areas    /locations: every place A to Z (state, search key, label, suffix, link)
 *   counties state pages: the county groups (key, heading, places) and the chips
 *
 * EVERY link is remapped through the package's link map (`final_url_later` → `link_to_use_now`), so
 * only the 13 pilot URLs are new and every other hub / town keeps its current URL (README §4). A link
 * the map doesn't know fails the run. Offices are checked against JBP_Office_NAP_2026-11-09.csv (19,
 * German Village excluded), then Brief 231 appends offices-supplement.csv (German Village, 20th). Run:
 *   node scripts/city-pruning/extract-locations-data.mjs "<…/Phase1_Pilot_2026-11-18/templates>"
 */
import fs from 'node:fs';
import path from 'node:path';

const T = process.argv[2];
if (!T) throw new Error('usage: extract-locations-data.mjs <templates dir>');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'lib', 'city-pruning', 'phase1-data.json'), 'utf8'));
const LINK = new Map(data.linkMap.map((r) => [r.finalUrlLater, r.linkToUseNow]));
const unknown = new Set();
const remap = (href) => {
  if (!href) return href;
  const to = LINK.get(href);
  if (!to) unknown.add(href);
  return to ?? href;
};
const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&rsquo;/g, '’')
    .replace(/&lsquo;/g, '‘')
    .replace(/&ldquo;/g, '“')
    .replace(/&rdquo;/g, '”')
    .replace(/&middot;/g, '·')
    .replace(/&quot;/g, '"')
    // Numeric references, any form (&#39; and &#x27; both occur — "O&#x27;Hare" shipped undecoded on 2026-11-19).
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)));

function scriptData(html) {
  const grab = (name) => {
    const m = html.match(new RegExp(`var ${name}=(\\[[\\s\\S]*?\\]|\\{[\\s\\S]*?\\});[^\\n]*\\n`));
    if (!m) throw new Error(`no ${name} in prototype script`);
    return JSON.parse(m[1]);
  };
  const OFF = grab('OFF');
  const TOWNS = grab('TOWNS');
  const ZIP = grab('ZIP');
  return {
    offices: OFF.map(([name, st, key, url, phone, lat, lng, city, address]) => ({ name, st, key, url: remap(url), phone, lat, lng, city, address })),
    towns: TOWNS.map(([name, st, office, tier, link]) => ({ name, st, office, tier, link: link ? remap(link) : '' })),
    zips: ZIP,
  };
}

/** `<li data-…>inner</li>` items of a list. */
function items(listHtml) {
  const out = [];
  for (const m of listHtml.matchAll(/<li([^>]*)>([\s\S]*?)<\/li>/g)) {
    const attrs = m[1];
    if (/class="sa-letter"/.test(attrs)) continue;
    const st = attrs.match(/data-st="([^"]*)"/)?.[1] ?? '';
    const n = decode(attrs.match(/data-n="([^"]*)"/)?.[1] ?? '');
    let inner = m[2];
    const suffix = inner.match(/<span class="sa-in">([\s\S]*?)<\/span>/)?.[1];
    inner = inner.replace(/\s*<span class="sa-in">[\s\S]*?<\/span>/, '');
    const a = inner.match(/^<a href="([^"]+)">([\s\S]*?)<\/a>$/);
    out.push({ st, n, label: decode(a ? a[2] : inner).trim(), ...(suffix ? { suffix: decode(suffix) } : {}), ...(a ? { href: remap(a[1]) } : {}) });
  }
  return out;
}

// ── /locations ──────────────────────────────────────────────────────────────────────────────────
const idx = fs.readFileSync(path.join(T, 'Locations - Index Page', 'index.html'), 'utf8');
const saList = idx.match(/<ul class="cb-list sa-list" id="sa-list">([\s\S]*?)<\/ul>/)[1];
const index = { ...scriptData(idx), areas: items(saList) };

// ── State pages ─────────────────────────────────────────────────────────────────────────────────
function statePage(dir) {
  const html = fs.readFileSync(path.join(T, dir, 'index.html'), 'utf8');
  const chipsHtml = html.match(/<div class="lc-tabs sa-tabs st-chips"[^>]*>([\s\S]*?)<\/div>/)[1];
  const chips = [...chipsHtml.matchAll(/<button[^>]*data-g="([^"]*)"[^>]*>([^<]*)<span>(\d+)<\/span><\/button>/g)].map((m) => ({ key: m[1], label: decode(m[2]).trim(), count: Number(m[3]) }));
  const counties = [...html.matchAll(/<div class="st-county" data-g="([^"]*)"><h3 class="st-county-h">([\s\S]*?) <span>(\d+)<\/span><\/h3><ul class="cb-list sa-list">([\s\S]*?)<\/ul><\/div>/g)].map((m) => ({
    key: m[1],
    heading: decode(m[2]).trim(),
    count: Number(m[3]),
    places: items(m[4]),
  }));
  for (const c of counties) if (c.places.length !== c.count) throw new Error(`${dir}: county "${c.heading}" lists ${c.places.length} places, heading says ${c.count}`);
  return { ...scriptData(html), chips, counties };
}
const illinois = statePage('State Page - Illinois');
const ohio = statePage('State Page - Ohio');

// ── Checks ──────────────────────────────────────────────────────────────────────────────────────
if (unknown.size) throw new Error(`links not in the link map: ${[...unknown].join(', ')}`);
const nap = new Map(data.offices.map((o) => [o.office, o]));
for (const o of index.offices) {
  const n = nap.get(o.name);
  if (!n) throw new Error(`/locations office "${o.name}" is not in the NAP sheet`);
  if (n.address !== o.address || n.phone !== o.phone) throw new Error(`/locations office "${o.name}" differs from the NAP sheet`);
}
// The prototypes themselves still hold the package's 19 (German Village was left out of them, README §4);
// Brief 231 adds it below from the supplement, never by editing a package file.
if (index.offices.length !== 19) throw new Error(`the /locations prototype lists ${index.offices.length} offices, expected 19`);
if (index.offices.some((o) => /german village/i.test(o.name))) throw new Error('the package prototype now lists German Village — drop it from offices-supplement.csv');

// ── Brief 231: offices confirmed after the package (data/city-pruning/phase1-pilot/offices-supplement.csv) ──
// Marketing 2026-12-01: German Village (GBP confirmed after Nov 9) goes into every office finder. Each
// supplement row must equal its Global Settings record (the `*_OFFICE` constant of scripts/add-*-office.ts)
// and is appended after the package's rows. In the finder it also takes the towns its office page lists
// under "Neighborhoods We Serve" (data/city-batches/*/<slug>/hub.json) and its own ZIP — every other town
// and ZIP keeps the package's office.
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') q = false;
      else field += c;
      continue;
    }
    if (c === '"') q = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim() !== ''));
}
const SUP_HEADER = ['Office', 'State', 'Address (GBP)', 'Phone (Google listing)', 'Latitude', 'Longitude', 'Office page'];
const [supHeader, ...supRows] = parseCsv(fs.readFileSync(path.join(ROOT, 'data', 'city-pruning', 'phase1-pilot', 'offices-supplement.csv'), 'utf8'));
if (JSON.stringify(supHeader) !== JSON.stringify(SUP_HEADER)) throw new Error(`offices-supplement.csv header must be: ${SUP_HEADER.join(',')}`);

/** The Global Settings office records the add-*-office scripts write (their string and number fields). */
const gsRecords = fs
  .readdirSync(path.join(ROOT, 'scripts'))
  .filter((f) => /^add-.+-office\.ts$/.test(f))
  .flatMap((f) => {
    const m = fs.readFileSync(path.join(ROOT, 'scripts', f), 'utf8').match(/export const [A-Z_]+_OFFICE = \{([\s\S]*?)\r?\n\};/);
    if (!m) return [];
    const rec = { file: f };
    for (const [, k, str, num] of m[1].matchAll(/^\s*(\w+): (?:'([^']*)'|(-?[\d.]+)),?\s*$/gm)) rec[k] = str ?? Number(num);
    return [rec];
  });

for (const [name, st, address, phone, lat, lng, page] of supRows) {
  const slug = page.replace(/^\//, '');
  const gs = gsRecords.find((r) => r.slug === slug);
  if (!gs) throw new Error(`supplement office "${name}": no Global Settings record with slug "${slug}" in scripts/add-*-office.ts`);
  const hubFile = fs
    .readdirSync(path.join(ROOT, 'data', 'city-batches'))
    .map((d) => path.join(ROOT, 'data', 'city-batches', d, slug, 'hub.json'))
    .find((p) => fs.existsSync(p));
  if (!hubFile) throw new Error(`supplement office "${name}": no data/city-batches/*/${slug}/hub.json`);
  const hub = JSON.parse(fs.readFileSync(hubFile, 'utf8')).hub ?? {};
  // T-024: an office without its own Global Settings phone (Worthington's page shows the Central Ohio number)
  // still lists its Google number here: the one its page's schema carries (`office.schemaTelephone`).
  const schemaPhone = (hub.office?.schemaTelephone ?? '').replace(/^\+1-(\d{3})-(\d{3}-\d{4})$/, '($1) $2');
  const want = { name: gs.name, st: gs.state, address: `${gs.streetAddress}, ${gs.city}, ${gs.state} ${gs.zip}`, phone: gs.phone ?? schemaPhone, lat: gs.lat, lng: gs.lng };
  const got = { name, st, address, phone, lat: Number(lat), lng: Number(lng) };
  for (const k of Object.keys(want)) if (want[k] !== got[k]) throw new Error(`supplement office "${name}": ${k} is "${got[k]}", its Global Settings record (${gs.file}) says "${want[k]}"`);
  if ([...index.offices, ...illinois.offices, ...ohio.offices].some((o) => o.name === name || o.key === name || o.url === page)) throw new Error(`supplement office "${name}" is already in the package data`);
  // The office's live URL as is — not remapped: the link map's current_url for German Village is its
  // pre-Brief 227 slug (/columbus-german-village), a 301 since Brief 227.
  const office = { name, st, key: name, url: page, phone, lat: Number(lat), lng: Number(lng), city: gs.city, address };
  const zip = address.match(/(\d{5})$/)?.[1];
  if (!zip) throw new Error(`supplement office "${name}": no ZIP at the end of its address`);

  // Its office page's "Neighborhoods We Serve" list → those towns move to it in the finder.
  // (T-024: a v7 office page lists them as `serviceAreas.towns`. Of those, only the ones the package's town
  // index knows can move; the rest have no row anywhere on /locations and are reported, not added.)
  const listed = (hub.office?.neighborhoods?.names ?? []).filter((n) => n !== name);
  const v7Towns = (hub.office?.serviceAreas?.towns ?? []).map((t) => t.label).filter((n) => n !== name);
  const known = (n) => index.towns.some((t) => t.name === n && t.st === st);
  const nbhd = [...listed, ...v7Towns.filter(known)];
  const notIndexed = v7Towns.filter((n) => !known(n));
  const stateData = st === 'IL' ? illinois : st === 'OH' ? ohio : null;
  if (!stateData) throw new Error(`supplement office "${name}": unknown state ${st}`);
  for (const target of [index, stateData]) {
    target.offices.push(office);
    for (const n of nbhd) {
      const rows = target.towns.filter((t) => t.name === n && t.st === st);
      if (rows.length !== 1) throw new Error(`supplement office "${name}": neighborhood "${n}" matches ${rows.length} town rows`);
      rows[0].office = office.key;
    }
    // Its own ZIP → it, in the package's "@office" form (as the Chicago ZIPs split between the two Chicago offices).
    const was = target.zips[zip] ?? [];
    // (T-024: or its service hub's name — ZIP 43085 is the Columbus office's in the package.)
    if (was.some((x) => x !== gs.city && x.toLowerCase() !== hub.serviceHub)) throw new Error(`supplement office "${name}": ZIP ${zip} already lists ${was.join(', ')} — decide by hand`);
    target.zips[zip] = [`@${office.key}`];
  }
  console.log(`[extract-locations] + ${name} (${st}) from offices-supplement.csv — towns: ${nbhd.join(', ')}; ZIP ${zip}${notIndexed.length ? `; not in the town index: ${notIndexed.join(', ')}` : ''}`);
}

const out = { index, illinois, ohio };
// No HTML entity may survive into the data: React escapes these strings again, so one would print literally.
const leftover = JSON.stringify(out).match(/&(#x?[0-9a-f]+|[a-z]+);/gi);
if (leftover) throw new Error(`undecoded HTML entities in the locations data: ${[...new Set(leftover)].join(' ')}`);
const file = path.join(ROOT, 'src', 'lib', 'city-pruning', 'locations-data.json');
fs.writeFileSync(file, JSON.stringify(out) + '\n');
const linked = (xs) => xs.filter((x) => x.href).length;
console.log(`[extract-locations] /locations: ${index.offices.length} offices, ${index.towns.length} towns, ${Object.keys(index.zips).length} ZIPs, ${index.areas.length} places (${linked(index.areas)} linked)`);
for (const [k, s] of [['illinois', illinois], ['ohio', ohio]]) {
  const places = s.counties.flatMap((c) => c.places);
  console.log(`[extract-locations] /locations/${k}: ${s.offices.length} offices, ${s.towns.length} towns, ${s.counties.length} groups, ${places.length} places (${linked(places)} linked), chips ${s.chips.map((c) => c.key || 'all').join('/')}`);
}
console.log(`[extract-locations] distinct links: ${[...new Set([...index.areas, ...illinois.counties.flatMap((c) => c.places), ...ohio.counties.flatMap((c) => c.places)].filter((x) => x.href).map((x) => x.href))].sort().join(' ')}`);
