/**
 * T-002 — DEV TOOL (not in the deploy). Reads the APPROVED prototypes on this machine and writes
 * scripts/data/t-002-phase-b.json, the content scripts/publish-t-002-phase-b.ts publishes. The
 * prototypes are the source of every word; nothing is rewritten here — only what the site cannot
 * take as-is is mapped (image/PDF paths, absolute links → site paths, prototype placeholder
 * anchors, the phone placeholder → {{phone}}, the Winter Guide checklist → the P2 checklist
 * component). Re-run it only if a prototype changes, then review the JSON diff.
 *
 *   node scripts/dev/t-002-extract.mjs ["<Knowledge Hub folder>"]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const KH = process.argv[2] || 'C:/Users/marke/JBP/Knowledge Hub';
const P2_DIR = join(KH, 'Prototipos/Article Template/05_iterations/variantes');
const SA_DIR = join(KH, 'Prototipos/Straight Answers Template/pages');
const OUT = 'scripts/data/t-002-phase-b.json';
const IMG = '/images/knowledge-hub';
const BRAND_TAIL = / \| J\. Blanton Plumbing$/;

const decode = (s) =>
  s
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
const text = (html) => decode(html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());
const picker = (html, what) => (re) => {
  const m = re.exec(html);
  if (!m) throw new Error(`${what}: ${re} not found`);
  return m[1];
};

/**
 * Marketing, 2026-12-10: the Department of Energy page the prototypes cite ("Turn down the temp…",
 * energy.gov/energysaver/articles/turn-down-temp-dont-let-your-pipes-freeze) no longer exists — the
 * whole Energy Saver section answers "Page not found". The link and the mention of the Department
 * are removed and the sentence stays, unattributed; nothing else in the copy changes. Each of the
 * three citations must match exactly once across the guides, or the extract fails.
 */
const DOE = 'https://www.energy.gov/energysaver/articles/turn-down-temp-dont-let-your-pipes-freeze';
const DOE_FIXES = [
  [`Kitchen and bath pipes are <a href="${DOE}">usually not insulated</a> and rely`, 'Kitchen and bath pipes are usually not insulated and rely'],
  [`The Department of Energy points out that <a href="${DOE}">no single number protects every house</a>, so`, 'No single number protects every house, so'],
  [`since the <a href="${DOE}">Department of Energy</a> notes no single number protects every house`, 'since no single number protects every house'],
];
const doeHits = DOE_FIXES.map(() => 0);
const fixDoe = (s) => DOE_FIXES.reduce((acc, [from, to], i) => {
  const n = acc.split(from).length - 1;
  doeHits[i] += n;
  return n ? acc.split(from).join(to) : acc;
}, s);

/** The watch pages that exist after this ticket, by the prototypes' SA number. Others stay text. */
const SA_LINKS = { 3: '/knowledge-hub/water-heater-leaking-bottom' };

// ── Guides (P2) ─────────────────────────────────────────────────────────────────────────────────
const GUIDES = [
  { file: 'P2-portada.html', slug: 'pipe-insulation-101', create: true, terms: { primary: 'plumbing-tips', secondary: ['seasonal'], locations: [] } },
  {
    file: 'P2-winter-guide.html',
    slug: 'prepare-your-home-plumbing-for-the-chicago-cold-snap',
    create: false,
    // the live post's Chicagoland tag is kept
    terms: { primary: 'plumbing-tips', secondary: ['seasonal'], locations: ['chicagoland'] },
    checklist: 'winter-checklist',
  },
  { file: 'P2-5-signs.html', slug: '5-signs-you-need-to-call-an-emergency-plumber', create: false, terms: { primary: 'emergency', secondary: ['seasonal'], locations: [] } },
];

function readGuide(g) {
  const html = readFileSync(join(P2_DIR, g.file), 'utf8').replace(/<svg[\s\S]*?<\/svg>/g, '');
  const pick = picker(html, g.file);
  const title = text(pick(/<h1>([\s\S]*?)<\/h1>/));
  const metaTitle = decode(pick(/<title>([\s\S]*?)<\/title>/)).replace(BRAND_TAIL, '').trim();
  const dek = text(pick(/<p class="dek">([\s\S]*?)<\/p>/));
  const eyebrow = text(pick(/<span class="eyebrow">([\s\S]*?)<\/span>/));
  const heroSrc = pick(/<img class="cover-img cover-photo"[^>]*src="([^"]*)"/);
  const heroAlt = decode(pick(/<img class="cover-img cover-photo"[^>]*alt="([^"]*)"/));
  const shortAnswer = text(pick(/<p class="takeaways-label"[^>]*>The short answer<\/p>([\s\S]*?)<\/section>/));
  const main = pick(/<main id="content">([\s\S]*?)<\/main>/);

  // TOC short labels: the desktop TOC's text per anchor, matched to the H2 with that id.
  const tocNav = pick(/<nav class="toc"[\s\S]*?<ol id="toc">([\s\S]*?)<\/ol>/);
  const toc = new Map();
  for (const m of tocNav.matchAll(/<a href="#([^"]+)">([\s\S]*?)<\/a>/g)) toc.set(m[1], text(m[2]));
  const tocLabels = [];
  for (const m of main.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)) {
    const label = toc.get(m[1]);
    const heading = text(m[2]);
    if (label && m[1] !== 'faq' && m[1] !== 'rv' && label !== heading) tocLabels.push({ heading, label });
  }

  const bodyStart = main.indexOf('</details>', main.indexOf('<details class="toc-m"')) + '</details>'.length;
  const bodyEnd = main.indexOf('<section class="faq"');
  let body = main.slice(bodyStart, bodyEnd);

  // The Winter Guide's interactive checklist → the P2 checklist component, placed by its marker.
  const components = [];
  if (g.checklist) {
    const from = body.indexOf('<p class="check-progress"');
    const to = body.lastIndexOf('</ul>', body.indexOf('dl-btn')) + '</ul>'.length;
    if (from < 0 || to <= from) throw new Error(`${g.file}: checklist block not found`);
    const block = body.slice(from, to);
    const items = [];
    for (const m of block.matchAll(/<p class="check-group">([\s\S]*?)<\/p>\s*<ul class="checklist">([\s\S]*?)<\/ul>/g)) {
      items.push({ title: text(m[1]), text: '', checklist: Array.from(m[2].matchAll(/<span>([\s\S]*?)<\/span>/g)).map((x) => text(x[1])) });
    }
    if (!items.length) throw new Error(`${g.file}: no checklist groups`);
    // the "Download printable PDF" button under the list → the component's optional download field
    const dl = /<p><a class="btn btn-line dl-btn" href="[^"]*\/assets\/downloads\/([^"]+)"[^>]*>([\s\S]*?)<\/a><\/p>/.exec(body.slice(to));
    if (!dl) throw new Error(`${g.file}: download button not found`);
    components.push({ type: 'checklist', name: g.checklist, items, download: { label: text(dl[2]), url: `/downloads/${dl[1]}` } });
    body = `${body.slice(0, from)}<p>[[component:${g.checklist}]]</p>${body.slice(to).replace(dl[0], '')}`;
  }

  const unlinked = [];
  body = body
    .replace(/<\/?section\b[^>]*>/g, '')
    .replace(/<h2 id="[^"]*">/g, '<h2>')
    .replace(/ data-label="[^"]*"/g, '')
    .replace(/src="[^"]*\/assets\/images\/article\/([^"]+)"/g, (_m, p) => `src="${IMG}/${p}" loading="lazy"`)
    .replace(/href="[^"]*\/assets\/downloads\/([^"]+)"(\s+download)?/g, 'href="/downloads/$1"')
    .replace(/https:\/\/jblantonplumbing\.com\//g, '/')
    // the prototypes' placeholder anchors → the real pages
    .replace(/href="#winter-guide"/g, 'href="/knowledge-hub/prepare-your-home-plumbing-for-the-chicago-cold-snap"')
    .replace(/<a href="#">(Pipe Insulation 101)<\/a>/g, '<a href="/knowledge-hub/pipe-insulation-101">$1</a>')
    // SA-#N: a link only to a watch page that exists after T-002; the rest stay as text
    .replace(/<a href="#sa-(\d+)">([\s\S]*?)<\/a>/g, (_m, n, inner) => {
      if (SA_LINKS[n]) return `<a href="${SA_LINKS[n]}">${inner}</a>`;
      unlinked.push(`SA-${n}: ${text(inner)}`);
      return inner;
    })
    .replace(/\[WhatConverts number\]/g, '{{phone}}')
    .replace(/\n\s*/g, '\n')
    .trim();
  body = fixDoe(body);
  const dead = body.match(/href="#[^"]*"/g) ?? [];
  // in-page anchors must point at a heading id the site generates (slug of the H2, ≤60 chars)
  const ids = new Set(Array.from(body.matchAll(/<h2>([\s\S]*?)<\/h2>/g)).map((m) => text(m[1]).toLowerCase().replace(/['’"“”]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '')));
  for (const d of dead) if (!ids.has(d.slice(7, -1))) throw new Error(`${g.file}: dead in-page link ${d}`);
  for (const c of components) for (const it of c.items) it.checklist = it.checklist.map((s) => s.replace(/\[WhatConverts number\]/g, '{{phone}}'));

  const faqs = [];
  for (const m of pick(/<section class="faq"[^>]*>([\s\S]*?)<\/section>/).matchAll(/<summary>([\s\S]*?)<span[\s\S]*?<\/summary>\s*<p>([\s\S]*?)<\/p>/g)) {
    faqs.push({ q: text(m[1]), a: fixDoe(decode(m[2].trim())).replace(/https:\/\/jblantonplumbing\.com\//g, '/').replace(/\[WhatConverts number\]/g, '{{phone}}') });
  }
  const reviews = [];
  for (const m of pick(/<section class="reviews"[^>]*>([\s\S]*?)<\/section>/).matchAll(/<blockquote>([\s\S]*?)<\/blockquote>\s*<cite>([\s\S]*?)<\/cite>/g)) {
    reviews.push({ quote: text(m[1]).replace(/^“|”$/g, ''), author: text(m[2]), stars: 5 });
  }
  const related = Array.from(
    pick(/<section class="related"[^>]*>([\s\S]*?)<\/section>/).matchAll(/href="https:\/\/jblantonplumbing\.com\/knowledge-hub\/([^"]+)"/g)
  ).map((m) => m[1]);
  const image = heroSrc.replace(/^.*\/assets\/images\/article\//, `${IMG}/`);

  return {
    slug: g.slug,
    create: g.create,
    template: 'article-p2',
    source: g.file,
    title,
    excerpt: dek,
    body,
    image,
    metaTitle,
    // the prototypes' <meta description> is a leftover copy of the Columbus article's; the dek is used
    metaDescription: dek,
    terms: g.terms,
    related,
    v2: {
      dek,
      byline_name: '',
      image_alt: heroAlt,
      image_caption: '',
      takeaways: [shortAnswer],
      office: '',
      service_area: '',
      service_area_label: '',
      faqs,
      components,
      eyebrow_detail: eyebrow.split('·').slice(1).join('·').trim(),
      toc_labels: tocLabels,
      reviews,
    },
    notes: { unlinked },
  };
}

// ── Straight Answers watch pages ────────────────────────────────────────────────────────────────
const WATCH = [
  { slug: 'water-heater-leaking-bottom', topic: 'water-heaters', cta: '/water-heater-repair', thumb: 'sa-water-heater-leaking.webp' },
  // Marketing, 2026-12-10: the button text stays the prototype's and the URL is THAT service's page.
  { slug: 'sewer-pipe-repair-without-digging', topic: 'sewers', cta: '/sewer-repair', thumb: 'sa-trenchless-sewer-repair.webp' }, // "Sewer line repair"
  { slug: 'tree-roots-sewer-backup', topic: 'sewers', cta: '/sewer-camera-inspection', thumb: 'sa-tree-roots-sewer.webp' }, // "Sewer camera inspection"
  { slug: 'basement-floods-heavy-rain', topic: 'emergency', cta: '/basement-flooding', thumb: 'sa-basement-flooding.webp' },
];
const clock = (s) => {
  const p = s.trim().split(':').map(Number);
  return p.length === 2 ? p[0] * 60 + p[1] : p[0];
};
/** An ISO instant → Chicago local "YYYY-MM-DDTHH:MM" (the site stores the upload date in Chicago time). */
function chicago(iso) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date(iso));
  const v = (t) => parts.find((p) => p.type === t).value;
  return `${v('year')}-${v('month')}-${v('day')}T${v('hour')}:${v('minute')}`;
}

function readWatch(w) {
  const file = `${w.slug}.html`;
  const html = readFileSync(join(SA_DIR, file), 'utf8');
  const pick = picker(html, file);
  const ld = JSON.parse(pick(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/))['@graph'].find((n) => n['@type'] === 'VideoObject');
  const mainHtml = pick(/<main id="main">([\s\S]*?)<\/main>/).replace(/<svg[\s\S]*?<\/svg>/g, '');
  const mp = picker(mainHtml, file);
  const dur = /^PT(?:(\d+)M)?(?:(\d+)S)?$/.exec(ld.duration);
  const sec = (title) => mp(new RegExp(`<h2>${title}</h2>([\\s\\S]*?)</section>`));
  const lis = (h) => Array.from(h.matchAll(/<li>([\s\S]*?)<\/li>/g)).map((m) => text(m[1]));
  const data = sec('What our data shows');
  const job = sec('A real job from our team');
  const cta = mp(/<section class="cta">([\s\S]*?)<\/section>/);
  const ctaHref = /<a class="btn o" href="([^"]*)"/.exec(cta)?.[1] ?? '';
  if (ctaHref !== '#service-url' && ctaHref !== w.cta) throw new Error(`${file}: prototype CTA ${ctaHref} ≠ ${w.cta}`);

  return {
    slug: w.slug,
    create: true,
    template: 'sa-watch',
    source: file,
    title: text(mp(/<h1>([\s\S]*?)<\/h1>/)),
    excerpt: ld.description,
    body: '',
    // the card thumbnail of the prototypes' "More Straight Answers" (og:image stays the YouTube thumbnail)
    image: `${IMG}/${w.slug}/thumb.webp`,
    metaTitle: decode(pick(/<title>([\s\S]*?)<\/title>/)).replace(BRAND_TAIL, '').trim(),
    metaDescription: decode(pick(/<meta name="description" content="([^"]*)"/)),
    terms: { primary: 'straight-answers', secondary: [w.topic], locations: [] },
    related: [],
    thumbSource: w.thumb,
    v2: {
      dek: '', byline_name: '', image_alt: '', image_caption: '', takeaways: [], office: '', service_area: '', service_area_label: '', components: [],
      faqs: Array.from(mp(/<div class="faq"><h2>Questions callers ask us<\/h2>([\s\S]*?)<\/div>/).matchAll(/<summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p>/g)).map((m) => ({
        q: text(m[1]),
        a: decode(m[2].trim()),
      })),
      sa: {
        video_id: /embed\/([A-Za-z0-9_-]{11})/.exec(ld.embedUrl)[1],
        upload_date: chicago(ld.uploadDate),
        duration: Number(dur?.[1] ?? 0) * 60 + Number(dur?.[2] ?? 0),
        badge: text(mp(/<span class="badge">([\s\S]*?)<\/span>/)),
        short_title: text(mp(/<span aria-current="page">([\s\S]*?)<\/span>/)),
        category_label: text(mp(/<p class="meta"><a href="#">([\s\S]*?)<\/a>/)),
        // blank: the link follows the page's thematic (secondary) topic
        category_url: '',
        short_answer: decode(mp(/<div class="label">The short answer<\/div><p>([\s\S]*?)<\/p>/).trim()),
        data_source: text(/<p class="src">([\s\S]*?)<\/p>/.exec(data)[1]),
        bars: Array.from(data.matchAll(/<li><span>([\s\S]*?)<\/span><i><u style="width:(\d+)%"><\/u><\/i>/g)).map((m) => ({ label: text(m[1]), pct: Number(m[2]) })),
        data_takeaways: lis(/<ul class="ticks"[^>]*>([\s\S]*?)<\/ul>/.exec(data)[1]),
        chapters: Array.from(mp(/<ol class="chap">([\s\S]*?)<\/ol>/).matchAll(/<li[^>]*data-t="(\d+)"[^>]*><b>[^<]*<\/b>([\s\S]*?)<\/li>/g)).map((m) => ({ t: Number(m[1]), label: text(m[2]) })),
        when_to_call: lis(sec('When to call a plumber')),
        cta_heading: text(/<h2>([\s\S]*?)<\/h2>/.exec(cta)[1]),
        cta_text: text(/<p>([\s\S]*?)<\/p>/.exec(cta)[1]),
        cta_button_label: text(/<a class="btn o"[^>]*>([\s\S]*?)<\/a>/.exec(cta)[1]),
        cta_url: w.cta,
        job_text: text(/<p>([\s\S]*?)<\/p>/.exec(job)[1]),
        job_photos: Array.from(job.matchAll(/<img src="[^"]*\/(job-\d\.webp)" alt="([^"]*)"/g)).map((m) => ({ url: `${IMG}/${w.slug}/${m[1]}`, alt: decode(m[2]) })),
        reviews: Array.from(sec('What homeowners say').matchAll(/<\/div>([\s\S]*?)<cite>([\s\S]*?)<\/cite>/g)).map((m) => ({
          quote: text(m[1]).replace(/^“|”$/g, ''),
          author: text(m[2]),
          avatar: '',
        })),
        transcript: Array.from(mp(/<summary>Read the transcript<\/summary><ol>([\s\S]*?)<\/ol>/).matchAll(/<li><b>([\d:]+)<\/b><span>([\s\S]*?)<\/span><\/li>/g)).map((m) => ({ t: clock(m[1]), text: text(m[2]) })),
        more: Array.from(mp(/<h2>More Straight Answers<\/h2><div class="more">([\s\S]*?)<\/div>/).matchAll(/href="([^"]+)\.html"/g)).map((m) => m[1]),
      },
    },
    notes: {},
  };
}

const pages = [...GUIDES.map(readGuide), ...WATCH.map(readWatch)];
if (doeHits.some((n) => n !== 1)) throw new Error(`Department of Energy citations: expected 1 match each, got ${doeHits.join(', ')}`);
if (JSON.stringify(pages).includes('energy.gov/energysaver')) throw new Error('an energy.gov/energysaver link is still in the content');
writeFileSync(OUT, `${JSON.stringify({ ticket: 'T-002', pages }, null, 1)}\n`);
for (const p of pages) {
  const sa = p.v2.sa;
  console.log(
    `${p.slug} [${p.template}] "${p.title}"\n   meta "${p.metaTitle}" · body ${p.body.length} · faqs ${p.v2.faqs.length}` +
      (sa
        ? ` · video ${sa.video_id} ${sa.upload_date} ${sa.duration}s · chapters ${sa.chapters.length} · bars ${sa.bars.length} · takeaways ${sa.data_takeaways.length} · call ${sa.when_to_call.length} · photos ${sa.job_photos.length} · reviews ${sa.reviews.length} · transcript ${sa.transcript.length} · more ${sa.more.join(',')} · cat "${sa.category_label}" · cta "${sa.cta_button_label}" → ${sa.cta_url}`
        : ` · toc labels ${p.v2.toc_labels.length} · reviews ${p.v2.reviews.length} · related ${p.related.join(',')} · components ${p.v2.components.map((c) => `${c.name}(${c.items.map((i) => i.checklist.length).join('+')})`).join(',') || '-'} · imgs ${(p.body.match(/<img/g) ?? []).length} · unlinked ${p.notes.unlinked.length ? p.notes.unlinked.join(' | ') : '-'}`)
  );
}
console.log(`\nwrote ${OUT}`);
