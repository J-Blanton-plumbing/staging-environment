#!/usr/bin/env node
/**
 * Brief 212 (Track A/B, the Brief 204 pattern) — the CITY PAGES LIVE CHECK: the City Hub and City
 * Service V2 pages of every batch in src/lib/city-batches.ts serve their CMS rows, unchanged across a
 * deploy, and are SEO-clean. Plain Node (no dependencies), so it runs on the box.
 *
 *   node scripts/check-city-pages-live.mjs --snapshot --base=http://localhost:3000 --out=.city-pages-snapshot
 *       BEFORE the build swap (deploy.sh): each page's normalised <head> facts + page markup, as served
 *       by the build that is still live (and before any seed of this deploy writes).
 *   node scripts/check-city-pages-live.mjs --compare --base=http://localhost:3000 --snapshot-dir=.city-pages-snapshot [--expect-changed=geneva,elgin]
 *       AFTER the swap (deploy.yml health check). For every hub + 29 service pages per city:
 *         1. 200 (an unpublished row → 404 and out of the sitemap is EDITOR STATE: reported, exit 0);
 *         2. a page whose row holds hub / V2 content serves it ("row") — never the fallback;
 *         3. listed in the sitemap exactly once;
 *         4. exactly one <h1>, a title with one brand tail, a self canonical, and (Brief 216,
 *            Marketing 2026-10-21) exactly ONE FAQPage JSON-LD whose questions and answers equal the
 *            page's visible FAQ text — on a page served by the City Hub / City Service V2 template;
 *            a Batch 3 page still on its legacy template is only checked for 200 + the snapshot;
 *         5. markup byte-identical to the snapshot — except for the cities in --expect-changed (a
 *            deploy that INTENDS to change them, e.g. the Batch 2 publish), which must instead serve
 *            their rows. A delta anywhere else turns the check red: read its diff. One delta is the
 *            Brief 216 rollout itself and is allowed: a FAQPage / Plumber JSON-LD block ADDED to a
 *            page whose snapshot had none of that type (once present, any change to it is a delta);
 *         6. (Brief 216) the 10 sewer v2 pages carry NO FAQPage — FAQPage is allowed on the two city
 *            templates only.
 *         7. (Brief 218) every hub / service office node carries `parentOrganization: {"@id": ORG_ID}`
 *            (the one key that deploy added — a snapshot delta of exactly that key is allowed), and the
 *            HOMEPAGE carries its own Organization + WebSite + WebPage graph and NO office node: one
 *            Organization (`ORG_ID`) whose 19 `department` refs each match a live hub's `#office`,
 *            no review / Product in the raw HTML, one <h1> and it is sr-only, both market names.
 *         8. (Brief 221) an aggregateRating sits only on the page's own office node (city pages) or the
 *            Organization (homepage), in the spec's shape, and the page SHOWS that rating and count.
 * Exit 1 only for a page that should serve and doesn't, a fallback served over real content, a sitemap
 * count other than 1, an SEO-rule break, or an unexpected markup delta.
 */
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const args = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, ...v] = a.replace(/^--/, '').split('='); return [k, v.length ? v.join('=') : true]; }));
const BASE = String(args.base ?? 'http://localhost:3000').replace(/\/$/, '');
const SITE = 'https://jblantonplumbing.com';

// Kept in step with src/lib/city-batches.ts and CITY_SERVICE_V2_SLUGS (this script cannot import TS).
// Brief 229 (City Pruning Phase 1 Pilot): Tinley Park, Mokena and Skokie moved to their -il URLs (the legacy
// URLs 301 — checked below, PILOT_MOVES).
const CITIES = ['northbrook', 'columbus', 'tinley-park-il', 'joliet', 'naperville', 'arlington-heights', 'elgin', 'mchenry', 'algonquin', 'geneva',
  'mokena-il', 'hinsdale', 'skokie-il', 'chicago-lincoln-park', 'elmhurst', 'chicago-ravenswood', 'evanston', 'hanover-park',
  'highland-park'];
/**
 * Brief 229: the pilot's legacy URLs and where each must 301 in ONE hop (a sample of every redirect group;
 * scripts/city-pruning/check-phase1-redirects.mjs walks all 111 rows), and the pages whose title renders
 * WITHOUT the automatic brand suffix (Track E: exactly these, so zero brand tails is the rule there).
 * Brief 230: only pages that MOVE 301; Tier 4 towns and town service pages stay live with noindex.
 */
const PILOT_MOVES = [
  ['/mokena', '/mokena-il'], ['/tinley-park', '/tinley-park-il'], ['/skokie', '/skokie-il'],
  ['/mokena/drain-cleaning', '/mokena-il/drain-cleaning'], ['/skokie/water-heater-repair', '/skokie-il/water-heater-repair'],
  ['/frankfort', '/frankfort-il'], ['/niles', '/niles-il'],
  ['/locations/chicagoland', '/locations/illinois'], ['/locations/central-ohio', '/locations/ohio'],
];
/**
 * Brief 230: pages the pilot keeps LIVE with `noindex, follow` (PPC landing pages) — a sample of Tier 4
 * town pages and town service pages across the 3 areas: 200, the robots meta once, a self canonical, and
 * in no sitemap (scripts/city-pruning/check-phase1-noindex.mjs walks all 1,073).
 */
const PILOT_NOINDEX = ['/alsip', '/arbury-hills', '/golf', '/orland-park/drain-cleaning', '/frankfort-square/sewer-repair', '/schiller-park/water-heater-repair', '/park-ridge/sump-pumps'];
const NO_BRAND_SUFFIX = new Set(['/tinley-park-il', '/joliet', '/columbus']);
/**
 * Brief 227: OFFICE PAGES — a City Hub with NO service pages of its own (src/lib/content/cities
 * `officePage`). Their hub is checked like every hub; every `/{slug}/{service}` must 404, and the legacy
 * page each one replaced must 301 to it in ONE hop (src/lib/redirects/office-pages.ts).
 */
const OFFICE_PAGES = [{ slug: 'columbus-german-village-oh', legacy: '/columbus-german-village' }, { slug: 'worthington-oh' /* T-024: a new page, it replaced none */ }];
// T-036: the general service pages (service-pages-v3) left this list: they carry their own FAQPage.
const SEWER_PAGES = ['/services/sewer', '/sewer-repair', '/sewer-camera-inspection', '/sewer-line-replacement', '/trenchless-sewer-repair', '/sewer-line-installation'];
/**
 * Brief 217: pages outside the two city templates that must keep the footer's office graph. Brief 218
 * took `/` out: the homepage carries its own Organization graph instead (homepageProblems below).
 */
// Brief 229: /locations is a pilot page now (ItemList of offices, no footer graph) — /financing samples a main page instead.
const OTHER_PAGES = ['/services', '/services/plumbing', '/services/sewer', '/financing', '/knowledge-hub', '/wilmette', '/wilmette/drain-cleaning'];
/** Brief 188 / 218: the ONE Organization `@id` (src/lib/schema/organization-ref.ts). */
const ORG_ID = `${SITE}/#organization`;
/** Brief 218: the homepage Organization's department count (the package's 19 offices). */
const HOME_DEPARTMENTS = 21; // Brief 227: + German Village (the 20th office); T-024: + Worthington (the 21st)
/** JSON-LD types Brief 216 adds to these pages (allowed once as an addition — see 5. above). */
const NEW_LD_TYPES = ['FAQPage', 'Plumber'];
const SERVICES = ['basement-flooding', 'burst-pipe-repair', 'catch-basin', 'commercial-water-heater', 'drain-cleaning', 'ejector-pump', 'emergency-plumbing', 'faucet-installation-repair', 'garbage-disposal-installation-repair', 'gas-fireplace', 'gas-line-installation', 'gas-line-repair', 'hydro-jetting', 'leak-repairs', 'overhead-sewer-systems', 'plumbing-maintenance', 'sewage-line-backup-services', 'sewer-maintenance', 'sewer-repair', 'sewer-rodding', 'shower-repair', 'sump-pumps', 'tankless-water-heater', 'toilet-installation-repair', 'trenchless-sewer-repair', 'video-camera-sewer-inspections', 'water-filtration-systems', 'water-heater-installation', 'water-heater-repair'];
const PAGES = [...CITIES.flatMap((c) => [`/${c}`, ...SERVICES.map((s) => `/${c}/${s}`)]), ...OFFICE_PAGES.map((o) => `/${o.slug}`)];
const HUB_SLUGS = [...CITIES, ...OFFICE_PAGES.map((o) => o.slug)];
const file = (p) => p.slice(1).replace(/\//g, '__') + '.txt';

async function get(p) {
  const r = await fetch(BASE + p, { redirect: 'manual', headers: { 'User-Agent': 'jbp-city-pages-check', Accept: 'text/html' } });
  return { status: r.status, text: await r.text() };
}

/** The parts of a page a deploy must not change, normalised only for build-specific noise. */
export function fingerprint(html) {
  const head = html.slice(0, html.indexOf('</head>') + 7);
  const title = (head.match(/<title>([\s\S]*?)<\/title>/) || [])[1] ?? '';
  const desc = (head.match(/<meta name="description" content="([^"]*)"/) || [])[1] ?? '';
  const canon = (head.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] ?? '';
  const robots = (head.match(/<meta name="robots" content="([^"]*)"/) || [])[1] ?? '';
  let start = -1;
  for (const id of ['city-hub-v2', 'city-service-v2']) {
    start = html.indexOf(`<div id="${id}"`);
    if (start >= 0) break;
  }
  if (start < 0) start = html.indexOf('<main');
  const end = html.indexOf('</main>', start);
  let region = start >= 0 && end > start ? html.slice(start, end) : '';
  const ld = [...region.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  region = region
    .replace(/<script\b[\s\S]*?<\/script>/g, '')
    .replace(/<!--\$\?-->/g, '<!--$-->') // a Suspense boundary that streamed late on a cold first request
    .replace(/\/_next\/static\/[^"']+/g, '/_next/static/X');
  return [`TITLE ${title}`, `DESC ${desc}`, `CANONICAL ${canon}`, `ROBOTS ${robots}`, ...ld.map((j) => `LD ${j}`), 'REGION', region.replace(/></g, '>\n<')].join('\n');
}

const decode = (t) =>
  t.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '').replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const ldBlocks = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return null; } }).filter(Boolean);

/**
 * Brief 216: the page's FAQPage JSON-LD vs its visible FAQ (.faq-q-text / .faq-full, in order).
 * `expect` = 1 on a City Hub / City Service V2 render, 0 anywhere else.
 */
export function faqProblems(html, expect) {
  const out = [];
  const faqs = ldBlocks(html).filter((j) => j['@type'] === 'FAQPage');
  if (faqs.length !== expect) return [`${faqs.length} FAQPage JSON-LD block(s) (expected ${expect})`];
  if (!expect) return out;
  const qs = [...html.matchAll(/<span class="faq-q-text">([\s\S]*?)<\/span>/g)].map((m) => decode(m[1]));
  const as = [...html.matchAll(/<p class="faq-full">([\s\S]*?)<\/p>/g)].map((m) => decode(m[1]));
  const ld = faqs[0].mainEntity ?? [];
  if (ld.length !== qs.length || qs.length !== as.length) return [`FAQPage has ${ld.length} questions, the page shows ${qs.length}`];
  ld.forEach((e, i) => {
    if (e.name !== qs[i]) out.push(`FAQPage Q${i + 1} "${e.name}" ≠ the visible question "${qs[i]}"`);
    if (e.acceptedAnswer?.text !== as[i]) out.push(`FAQPage Q${i + 1}: the answer ≠ the visible answer ("${String(e.acceptedAnswer?.text).slice(0, 80)}" vs "${as[i].slice(0, 80)}")`);
  });
  return out;
}

const OFFICE_TYPES = ['Plumber', 'PlumbingBusiness', 'LocalBusiness'];
const isOffice = (n) => [].concat(n?.['@type'] ?? []).some((t) => OFFICE_TYPES.includes(t));
const typesOf = (n) => [].concat(n?.['@type'] ?? []);
/** Every top-level node on the page (an `@graph` block contributes its nodes). */
const ldNodes = (blocks) => blocks.flatMap((b) => (Array.isArray(b['@graph']) ? b['@graph'] : [b]));
/**
 * Brief 218 (fact-check 5): the footer's all-offices graph, found by TYPE — an `@graph` holding
 * PlumbingBusiness nodes. "Any block with @graph" stopped meaning that once the homepage gained its own
 * Organization `@graph`.
 */
const footerGraphOf = (blocks) => blocks.find((b) => Array.isArray(b['@graph']) && b['@graph'].some((n) => typesOf(n).includes('PlumbingBusiness')));

/**
 * Brief 217 (Marketing 2026-10-22, decision 4) — one location per city page. On a City Hub / City
 * Service V2 render: NO footer @graph; exactly one office node, its own office's (`/{city}#office`),
 * sameAs = hasMap = its GBP link, no geo; on a service page the Service `provider` is a reference to
 * it. `problems` = code faults (exit 1); `notes` = editor state (a hub whose GBP link was removed in
 * /admin emits no node — reported, exit 0, Brief 186).
 */
export function oneLocationProblems(p, html) {
  const problems = [];
  const notes = [];
  const blocks = ldBlocks(html);
  if (footerGraphOf(blocks)) problems.push('the footer\'s all-offices @graph is on the page (one location per city page)');
  const nodes = blocks.flatMap((b) => (Array.isArray(b['@graph']) ? b['@graph'] : [b])).filter(isOffice);
  const city = p.split('/')[1];
  const id = `${SITE}/${city}#office`;
  const svc = blocks.find((b) => b['@type'] === 'Service');
  if (nodes.length === 0) {
    notes.push(`${p}: no office node — the /${city} hub has no Google Business Profile link (editor state)`);
    return { problems, notes };
  }
  if (nodes.length !== 1) problems.push(`${nodes.length} office nodes (expected exactly 1)`);
  const n = nodes[0];
  if (n['@id'] !== id) problems.push(`office node @id "${n['@id']}" is not ${id}`);
  if (!Array.isArray(n.sameAs) || n.sameAs.length !== 1 || n.sameAs[0] !== n.hasMap) problems.push('office node sameAs ≠ [hasMap]');
  if ('geo' in n) problems.push('office node carries geo (decision 5: no coordinates)');
  if (JSON.stringify(n.parentOrganization) !== JSON.stringify({ '@id': ORG_ID })) problems.push(`office node parentOrganization is ${JSON.stringify(n.parentOrganization)}, not {"@id":"${ORG_ID}"} (Brief 218)`);
  if (svc && JSON.stringify(svc.provider) !== JSON.stringify({ '@id': id })) problems.push(`Service provider is ${JSON.stringify(svc.provider).slice(0, 80)}, not a reference to ${id}`);
  return { problems, notes };
}

/** Brief 217: a page OUTSIDE the city templates keeps the footer graph (when the footer lists offices). */
export function footerGraphProblems(html) {
  const listed = /class="offices grid/.test(html);
  const graph = footerGraphOf(ldBlocks(html));
  if (listed && !graph) return ['the footer lists offices but its PlumbingBusiness @graph is missing — the one-location switch leaked outside the city templates'];
  return [];
}

/**
 * Brief 217 (deploy D-a): the one allowed markup delta on a service page — its Service `provider` was
 * the stored inline Plumber and is now a reference to the office node the page gained. Rewrites the
 * Service LD line(s) of `fp` to carry that reference, so before and after compare on everything else.
 */
function withProviderRef(fp, id) {
  return fp.split('\n').map((l) => {
    if (!l.startsWith('LD ')) return l;
    try {
      const j = JSON.parse(l.slice(3));
      if (j['@type'] !== 'Service' || !j.provider) return l;
      return 'LD ' + JSON.stringify({ ...j, provider: { '@id': id } }).replace(/</g, '\\u003c');
    } catch { return l; }
  }).join('\n');
}

/**
 * Brief 218 (Track B/D) — the homepage: its own Organization + WebSite + WebPage graph, no office node,
 * one sr-only <h1>, both market names in the server HTML. `liveOfficeIds` = the `#office` @ids the
 * hub pages served this run (each department ref must be one of them).
 */
export function homepageProblems(html, liveOfficeIds) {
  const out = [];
  const nodes = ldNodes(ldBlocks(html));
  const offices = nodes.filter(isOffice);
  if (offices.length) out.push(`${offices.length} office node(s) (${[...new Set(offices.flatMap(typesOf))].join('/')}) on the homepage — expected 0`);
  const orgs = nodes.filter((n) => typesOf(n).includes('Organization'));
  if (orgs.length !== 1) out.push(`${orgs.length} Organization nodes (expected exactly 1)`);
  const org = orgs[0];
  if (org && org['@id'] !== ORG_ID) out.push(`Organization @id "${org['@id']}" is not ${ORG_ID}`);
  const dept = Array.isArray(org?.department) ? org.department : [];
  if (org && dept.length !== HOME_DEPARTMENTS) out.push(`Organization department has ${dept.length} refs (expected ${HOME_DEPARTMENTS})`);
  if (liveOfficeIds) for (const d of dept) if (!liveOfficeIds.has(d?.['@id'])) out.push(`department ref ${d?.['@id']} matches no office node a live hub served`);
  for (const t of ['WebSite', 'WebPage']) {
    const n = nodes.filter((x) => typesOf(x).includes(t)).length;
    if (n !== 1) out.push(`${n} ${t} nodes (expected exactly 1)`);
  }
  // Brief 221 (C2): the Organization MAY carry the company aggregateRating (Homepage 2026, when its review
  // box shows those numbers); nothing else may, and no Review / Product markup ever.
  if (/"review"\s*:|"@type"\s*:\s*"(?:Review|Product)"/.test(html)) out.push('review / Product markup in the raw HTML');
  out.push(...ratingProblems(html, (n) => typesOf(n).includes('Organization')));
  const h1s = html.match(/<h1[\s>][^>]*>?/g) || [];
  if (h1s.length !== 1) out.push(`${h1s.length} <h1> elements (expected exactly 1)`);
  // The sr-only H1 + rotating market line is the CLASSIC homepage's (Brief 218). Homepage 2026 (Brief
  // 220, live since Marketing's switch) has one visible H1 — checking it for Classic's would fail every deploy.
  else if (!html.includes('class="home-2026"')) {
    if (!/<h1 class="sr-only">/.test(html)) out.push('the one <h1> is not the sr-only one');
    for (const w of ['Chicagoland', 'Columbus, OH']) if (!html.includes(`>${w}</span>`)) out.push(`"${w}" is not in the server HTML`);
  }
  return out;
}

/** 3529 → "3,529" (the site's count format). */
const commas = (s) => String(s).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const shownWhole = (text, n) => new RegExp('(?<![\\d.,])' + n.replace(/[.,]/g, (c) => '\\' + c) + '(?![\\d]|[.,]\\d)').test(text);

/**
 * Brief 221 (Track C) — every AggregateRating on the page is the `aggregateRating` of an allowed node
 * (`isOwner`: the page's office node on a city page, the Organization on the homepage), in the spec's
 * shape, and its rating AND its comma-formatted count are VISIBLE on the page (visible = schema).
 */
export function ratingProblems(html, isOwner) {
  const out = [];
  const nodes = ldNodes(ldBlocks(html));
  // Counted in the JSON-LD blocks (the RSC payload repeats each block's text).
  const all = ldBlocks(html).reduce((k, b) => k + (JSON.stringify(b).match(/"AggregateRating"/g) || []).length, 0);
  const rated = nodes.filter((n) => n.aggregateRating);
  if (all !== rated.length) out.push(`${all} AggregateRating(s) in the JSON-LD, ${rated.length} on a top-level node's aggregateRating`);
  if (rated.length > 1) out.push(`${rated.length} nodes carry an aggregateRating (expected at most 1)`);
  const visible = decode(html.replace(/<script\b[\s\S]*?<\/script>/g, '').replace(/<head>[\s\S]*?<\/head>/, ''));
  for (const n of rated) {
    const r = n.aggregateRating;
    if (!isOwner(n)) out.push(`aggregateRating on a ${typesOf(n).join('/')} node (${n['@id'] ?? ''})`);
    if (r['@type'] !== 'AggregateRating' || !/^[1-5]\.\d$/.test(r.ratingValue) || !/^[1-9]\d*$/.test(r.reviewCount) || r.bestRating !== '5' || r.worstRating !== '1') {
      out.push(`aggregateRating is not the Brief 221 shape: ${JSON.stringify(r)}`);
      continue;
    }
    if (!shownWhole(visible, r.ratingValue) || !shownWhole(visible, commas(r.reviewCount))) {
      out.push(`aggregateRating ${r.ratingValue} · ${r.reviewCount} is not what the page shows (visible = schema)`);
    }
  }
  return out;
}

/** SEO rules every one of these pages must meet. */
export function seoProblems(p, html) {
  const out = [];
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) out.push(`${h1} <h1> elements (expected exactly 1)`);
  out.push(...faqProblems(html, 1));
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] ?? '';
  const tails = (title.match(/J\.(?:\s|&nbsp;)?Blanton|\bJBP\b/g) || []).length;
  const wantTails = NO_BRAND_SUFFIX.has(p) ? 0 : 1; // Brief 229: the suffix-free pages
  if (tails !== wantTails) out.push(`title "${title}" carries ${tails} brand tails (expected ${wantTails})`);
  const canon = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] ?? '';
  if (canon !== SITE + p) out.push(`canonical "${canon}" is not self (${SITE + p})`);
  return out;
}

async function snapshot() {
  const out = String(args.out ?? '.city-pages-snapshot');
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  let saved = 0;
  for (const p of PAGES) {
    try {
      const r = await get(p);
      if (r.status === 200) { fs.writeFileSync(path.join(out, file(p)), fingerprint(r.text)); saved++; }
    } catch (e) {
      console.log(`  snapshot ${p} → unreachable (${e.message})`);
    }
  }
  console.log(`city-pages snapshot: ${saved}/${PAGES.length} pages saved to ${out}`);
}

/**
 * Brief 218 (Track C): the one key that deploy adds to every office node — `parentOrganization` =
 * {"@id": ORG_ID}. Drops exactly that key/value from Plumber LD lines, so before and after compare on
 * everything else (a different value is left in place, and so still shows as a delta).
 */
function withoutParentOrg(fp) {
  return fp.split('\n').map((l) => {
    if (!l.startsWith('LD ')) return l;
    try {
      const j = JSON.parse(l.slice(3));
      if (!typesOf(j).includes('Plumber') || JSON.stringify(j.parentOrganization) !== JSON.stringify({ '@id': ORG_ID })) return l;
      const { parentOrganization: _p, ...rest } = j;
      return 'LD ' + JSON.stringify(rest).replace(/</g, '\\u003c');
    } catch { return l; }
  }).join('\n');
}

/** A fingerprint with the LD lines of `types` removed (the Brief 216 allowed-addition comparison). */
function withoutLd(fp, types) {
  return fp.split('\n').filter((l) => {
    if (!l.startsWith('LD ')) return true;
    try { return !types.includes(JSON.parse(l.slice(3))['@type']); } catch { return true; }
  }).join('\n');
}
const ldTypesIn = (fp) => fp.split('\n').filter((l) => l.startsWith('LD ')).map((l) => { try { return JSON.parse(l.slice(3))['@type']; } catch { return '?'; } });

function firstDiff(a, b) {
  const x = a.split('\n'), y = b.split('\n');
  for (let i = 0; i < Math.max(x.length, y.length); i++) if (x[i] !== y[i]) return `line ${i + 1}:\n      before: ${(x[i] ?? '(none)').slice(0, 200)}\n      after:  ${(y[i] ?? '(none)').slice(0, 200)}`;
  return '';
}

async function sitemapCounts() {
  const index = (await get('/sitemap.xml')).text;
  const children = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const counts = Object.fromEntries([...PAGES, ...OFFICE_PAGES.flatMap((o) => o.legacy ?? []), ...PILOT_NOINDEX].map((p) => [p, 0]));
  for (const c of children) {
    const xml = (await get(c)).text;
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const p = new URL(m[1]).pathname;
      if (p in counts) counts[p]++;
    }
  }
  return counts;
}

async function compare() {
  const dir = String(args['snapshot-dir'] ?? '.city-pages-snapshot');
  const changed = new Set(String(args['expect-changed'] ?? '').split(',').filter(Boolean));
  // Cities a batch import published during THIS deploy (deploy.sh → import-city-batch.ts --changed-file):
  // their pages are meant to change, so they must serve their rows instead of matching the snapshot.
  const marker = path.join(dir, 'changed.txt');
  if (fs.existsSync(marker)) for (const c of fs.readFileSync(marker, 'utf8').split(/\s+/).filter(Boolean)) changed.add(c);
  const failures = [];
  const notes = [];
  let sources = {};
  try {
    const hubs = JSON.parse((await get(`/api/city-hubs/source?slugs=${HUB_SLUGS.join(',')}`)).text);
    const svcs = JSON.parse((await get(`/api/city-services-v2/source?cities=${CITIES.join(',')}`)).text);
    sources = { ...hubs, ...svcs };
  } catch (e) {
    failures.push(`source APIs unreadable: ${e.message}`);
  }
  const counts = await sitemapCounts().catch((e) => { failures.push(`sitemap unreadable: ${e.message}`); return {}; });
  const tally = {};
  const liveOfficeIds = new Set();
  for (const p of PAGES) {
    const city = p.split('/')[1];
    const s = sources[p] ?? { source: '(missing)', row: '?' };
    let r = await get(p).catch((e) => ({ status: 0, text: '', err: e.message }));
    const n = counts[p] ?? 0;
    tally[s.source] = (tally[s.source] ?? 0) + 1;
    if (s.source === 'not-found') {
      if (r.status !== 404) failures.push(`${p}: row is unpublished but the page answers ${r.status}`);
      if (n !== 0) failures.push(`${p}: row is unpublished but the sitemap lists it ${n}×`);
      notes.push(`${p}: unpublished in /admin (editor state) — 404, not in the sitemap, as expected`);
      continue;
    }
    if (r.status !== 200) { failures.push(`${p}: answered ${r.status}`); continue; }
    if ((s.row === 'hub' || s.row === 'v2') && s.source !== 'row') failures.push(`${p}: its row holds content but the page serves "${s.source}" (the stored content no longer fits — see the server log)`);
    if (changed.has(city) && s.source !== 'row') failures.push(`${p}: expected to serve its new CMS row this deploy, serves "${s.source}"`);
    if (n !== 1) failures.push(`${p}: listed ${n}× in the sitemap, expected exactly once`);
    if (s.source === 'row' || s.source === 'code') for (const prob of seoProblems(p, r.text)) failures.push(`${p}: ${prob}`);
    if (p.split('/').length === 2) for (const n of ldNodes(ldBlocks(r.text)).filter(isOffice)) if (n['@id']) liveOfficeIds.add(n['@id']);
    if (s.source === 'row' || s.source === 'code') {
      const one = oneLocationProblems(p, r.text);
      for (const prob of one.problems) failures.push(`${p}: ${prob}`);
      notes.push(...one.notes);
      // Brief 221: the office node's rating (when it has one) is the one the page shows.
      for (const prob of ratingProblems(r.text, (n) => n['@id'] === `${SITE}/${city}#office`)) failures.push(`${p}: ${prob}`);
    }
    const snap = path.join(dir, file(p));
    if (!changed.has(city) && fs.existsSync(snap)) {
      const before = fs.readFileSync(snap, 'utf8');
      let after = fingerprint(r.text);
      if (before !== after) {
        r = await get(p); // one retry: the first hit after a restart can stream differently
        after = fingerprint(r.text);
      }
      if (before !== after) {
        // Brief 216: a FAQPage / Plumber block ADDED where the snapshot had none is the rollout itself.
        const had = ldTypesIn(before);
        const added = NEW_LD_TYPES.filter((t) => !had.includes(t));
        // Brief 217: a service page that GAINED its hub's office node, with the Service provider now a
        // reference to it (one location per city page) — allowed once, only when that node is there.
        const id = `${SITE}/${city}#office`;
        const gainedOffice = !had.includes('Plumber') && ldTypesIn(after).includes('Plumber') && after.includes(`"@id":"${id}"`);
        if (withoutParentOrg(before) === withoutParentOrg(after)) tally['+parentOrganization'] = (tally['+parentOrganization'] ?? 0) + 1;
        else if (added.length && withoutLd(before, added) === withoutLd(after, added)) tally['+jsonld'] = (tally['+jsonld'] ?? 0) + 1;
        else if (gainedOffice && withoutLd(withProviderRef(before, id), added) === withoutLd(withProviderRef(after, id), added)) tally['+one-location'] = (tally['+one-location'] ?? 0) + 1;
        else failures.push(`${p}: markup changed across the swap — ${firstDiff(before, after)}`);
      }
    }
  }
  // Brief 227: an office page has no service pages, and its legacy page 301s to it in one hop.
  for (const o of OFFICE_PAGES) {
    for (const svc of ['drain-cleaning', 'sewer-repair', 'plumbing-services']) {
      const r = await get(`/${o.slug}/${svc}`).catch((e) => ({ status: 0, text: '' }));
      if (r.status !== 404) failures.push(`/${o.slug}/${svc}: answered ${r.status} — an office page has no service pages (expected 404)`);
    }
    if (!o.legacy) continue;
    const res = await fetch(BASE + o.legacy, { redirect: 'manual', headers: { 'User-Agent': 'jbp-city-pages-check' } }).catch(() => null);
    const loc = res?.headers.get('location') ?? '';
    if (!res || res.status !== 301 || new URL(loc, BASE).pathname !== `/${o.slug}`) failures.push(`${o.legacy}: expected one 301 to /${o.slug}, got ${res?.status ?? 'no answer'} ${loc}`);
    if (counts[o.legacy]) failures.push(`${o.legacy}: a redirect source is listed in the sitemap`);
  }
  // Brief 229: the pilot's legacy URLs — one 301 to the final page (query string kept), never in the sitemap.
  for (const [from, to] of PILOT_MOVES) {
    const res = await fetch(BASE + from + '?gclid=TEST123', { redirect: 'manual', headers: { 'User-Agent': 'jbp-city-pages-check' } }).catch(() => null);
    const loc = res?.headers.get('location') ?? '';
    const u = loc ? new URL(loc, BASE) : null;
    if (!res || res.status !== 301 || u?.pathname !== to || u?.search !== '?gclid=TEST123') failures.push(`${from}: expected one 301 to ${to}?gclid=TEST123, got ${res?.status ?? 'no answer'} ${loc}`);
  }
  for (const p of PILOT_NOINDEX) {
    const r = await get(p).catch(() => ({ status: 0, text: '' }));
    if (r.status !== 200) { failures.push(`${p}: expected 200 (a live noindex pilot page), got ${r.status}`); continue; }
    const robots = [...r.text.matchAll(/<meta name="robots" content="([^"]*)"/g)].map((m) => m[1]);
    if (robots.length !== 1 || robots[0] !== 'noindex, follow') failures.push(`${p}: robots meta ${JSON.stringify(robots)} — expected exactly one "noindex, follow"`);
    const canon = (r.text.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] ?? '';
    if (canon !== SITE + p) failures.push(`${p}: canonical "${canon}" is not self — a noindex page must not canonicalise elsewhere`);
    if ((counts[p] ?? 0) !== 0) failures.push(`${p}: a noindex pilot page is listed in the sitemap ${counts[p]}×`);
  }
  for (const p of SEWER_PAGES) {
    const r = await get(p).catch(() => ({ status: 0, text: '' }));
    if (r.status !== 200) { notes.push(`${p}: answered ${r.status} (sewer FAQPage rule not checked)`); continue; }
    for (const prob of faqProblems(r.text, 0)) failures.push(`${p}: ${prob} — FAQPage is allowed on the City Hub / City Service V2 templates only`);
    for (const prob of footerGraphProblems(r.text)) failures.push(`${p}: ${prob}`);
  }
  // Brief 217: the one-location rule is scoped to the two city templates — a sample of other page types
  // (homepage, a category, an article hub, a legacy city page and its service page) keeps the footer graph.
  for (const p of OTHER_PAGES) {
    const r = await get(p).catch(() => ({ status: 0, text: '' }));
    if (r.status !== 200) { notes.push(`${p}: answered ${r.status} (footer graph rule not checked)`); continue; }
    for (const prob of footerGraphProblems(r.text)) failures.push(`${p}: ${prob}`);
  }
  // Brief 218: the homepage's own graph (and no footer graph) — department refs checked against the
  // office nodes the hubs served above.
  {
    const r = await get('/').catch(() => ({ status: 0, text: '' }));
    if (r.status !== 200) failures.push(`/: answered ${r.status}`);
    else for (const prob of homepageProblems(r.text, liveOfficeIds)) failures.push(`/: ${prob}`);
  }
  console.log(`  sources: ${JSON.stringify(tally)}${changed.size ? `; expected to change: ${[...changed].join(', ')}` : ''}`);
  for (const n of notes.slice(0, 20)) console.log(`  i ${n}`);
  if (failures.length) {
    console.log('\n' + '!'.repeat(72));
    console.log('CITY PAGES LIVE CHECK FAILED (Brief 212):');
    for (const f of failures.slice(0, 60)) console.log(`  - ${f}`);
    if (failures.length > 60) console.log(`  … and ${failures.length - 60} more`);
    console.log('A markup delta means this deploy changed what these pages render (or someone published in');
    console.log('/admin during the deploy window); compare .city-pages-snapshot/ with the live page.');
    console.log('!'.repeat(72));
    process.exit(1);
  }
  console.log(`city-pages live check: all ${PAGES.length} pages OK (+ ${SEWER_PAGES.length} sewer pages FAQPage-free, ${OTHER_PAGES.length} pages with the footer graph, the homepage graph)`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  if (args.snapshot) await snapshot();
  else if (args.compare) await compare();
  else {
    console.error('usage: check-city-pages-live.mjs --snapshot|--compare [--base=URL] [--out=DIR|--snapshot-dir=DIR] [--expect-changed=a,b]');
    process.exit(2);
  }
}
