/**
 * Brief 233 (Track F) — DEV-ONLY fixtures for the visual check of the Guide (P2) template and the
 * Straight Answers watch page, which have no real content until Phase B.
 *
 * NOT in scripts/deploy.sh, and it refuses to run unless DATABASE_URL points at this machine
 * (localhost / 127.0.0.1 / ::1). It creates four PUBLISHED rows (create-once, keyed on slug):
 *
 *   zz-brief-233-p2-fixture            P2, filled from P2-portada.html (cover photo, eyebrow detail
 *                                      "Winter prep", short TOC labels, a table, 4 job photos with
 *                                      captions, FAQ, 3 reviews, related). Topics: Plumbing Tips +
 *                                      Seasonal (so the crumb is Seasonal — Decision 2).
 *   zz-brief-233-p2-fixture-fallbacks  the same body with every optional P2 field EMPTY: no hero, no
 *                                      dek, no eyebrow detail, no short labels, no takeaways, no FAQ,
 *                                      no reviews, no related; primary topic only (crumb Plumbing Tips).
 *   zz-brief-233-sa-fixture            the watch page, filled from water-heater-leaking-bottom.html,
 *                                      video ylYH4Z9W-i4. Its "More Straight Answers" card is the
 *                                      fallback fixture below (the prototype's other pages don't exist).
 *   zz-brief-233-sa-fixture-fallbacks  a watch page with ONLY what publishing requires (video id,
 *                                      upload date, H1) + the short answer: no badge, no data, no
 *                                      chapters, no CTA link (button hidden), no job, no reviews, no
 *                                      FAQ, no transcript, no "more", no secondary topic.
 *
 * The images are already in the repo under public/images/knowledge-hub/{pipe-insulation,
 * water-heater-leaking-bottom}/ (final file names, Phase B reuses them). The P2 body is read from
 * the prototype at run time (default path below, or --p2-source <file>).
 *
 *   npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/dev/brief-233-fixtures.ts           # dry run
 *   npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/dev/brief-233-fixtures.ts commit    # create
 *   npx ts-node --project tsconfig.scripts.json -r tsconfig-paths/register scripts/dev/brief-233-fixtures.ts commit --remove   # delete all four
 */
import { existsSync, readFileSync } from 'fs';
import type { Pool } from 'pg';

const env = existsSync('.env.local') ? readFileSync('.env.local', 'utf8') : '';
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = (env.match(/^DATABASE_URL=(.*)$/m) || [])[1]?.trim() || 'postgresql://postgres:jbp@localhost:5432/jbp_cms';
}

const args = process.argv.slice(2);
const COMMIT = args.includes('commit') || args.includes('--commit');
const REMOVE = args.includes('--remove');
const srcArg = args.indexOf('--p2-source');
const P2_SOURCE =
  srcArg >= 0 ? args[srcArg + 1] : 'C:/Users/marke/JBP/Knowledge Hub/Prototipos/Article Template/05_iterations/variantes/P2-portada.html';

export const FIXTURE_SLUGS = [
  'zz-brief-233-p2-fixture',
  'zz-brief-233-p2-fixture-fallbacks',
  'zz-brief-233-sa-fixture',
  'zz-brief-233-sa-fixture-fallbacks',
] as const;

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]', '::1']);
const P2_IMG = '/images/knowledge-hub/pipe-insulation';
const SA_IMG = '/images/knowledge-hub/water-heater-leaking-bottom';

// ── P2 from the prototype ───────────────────────────────────────────────────────────────────────────
const decode = (s: string) =>
  s
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ');
const text = (html: string) => decode(html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());

function readP2() {
  if (!existsSync(P2_SOURCE)) throw new Error(`P2 prototype not found at ${P2_SOURCE} (pass --p2-source <file>)`);
  const html = readFileSync(P2_SOURCE, 'utf8').replace(/<svg[\s\S]*?<\/svg>/g, '');
  const pick = (re: RegExp) => {
    const m = re.exec(html);
    if (!m) throw new Error(`P2 prototype: ${re} not found`);
    return m[1];
  };
  const title = text(pick(/<h1>([\s\S]*?)<\/h1>/));
  const dek = text(pick(/<p class="dek">([\s\S]*?)<\/p>/));
  const eyebrow = text(pick(/<span class="eyebrow">([\s\S]*?)<\/span>/));
  const heroAlt = decode(pick(/<img class="cover-img cover-photo"[^>]*alt="([^"]*)"/));
  const shortAnswer = text(pick(/<p class="takeaways-label"[^>]*>The short answer<\/p>([\s\S]*?)<\/section>/));
  const main = pick(/<main id="content">([\s\S]*?)<\/main>/);

  // TOC short labels: the desktop TOC's text per anchor, matched to the H2 with that id.
  const tocNav = pick(/<nav class="toc"[\s\S]*?<ol id="toc">([\s\S]*?)<\/ol>/);
  const toc = new Map<string, string>();
  for (const m of Array.from(tocNav.matchAll(/<a href="#([^"]+)">([\s\S]*?)<\/a>/g))) toc.set(m[1], text(m[2]));
  const tocLabels: { heading: string; label: string }[] = [];
  for (const m of Array.from(main.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g))) {
    const label = toc.get(m[1]);
    const heading = text(m[2]);
    if (label && m[1] !== 'faq' && m[1] !== 'rv' && label !== heading) tocLabels.push({ heading, label });
  }

  // Body = everything between the mobile TOC and the FAQ section, unwrapped from its <section>s.
  const bodyStart = main.indexOf('</details>', main.indexOf('<details class="toc-m"')) + '</details>'.length;
  const bodyEnd = main.indexOf('<section class="faq"');
  const body = main
    .slice(bodyStart, bodyEnd)
    .replace(/<\/?section\b[^>]*>/g, '')
    .replace(/<h2 id="[^"]*">/g, '<h2>')
    .replace(/ data-label="[^"]*"/g, '')
    .replace(/<figure class="art-fig"><img src="[^"]*\/pipe-insulation\/([^"]+)"([^>]*)><\/figure>/g, (_m, file: string, rest: string) => {
      const alt = /alt="([^"]*)"/.exec(rest)?.[1] ?? '';
      const w = /width="(\d+)"/.exec(rest)?.[1];
      const h = /height="(\d+)"/.exec(rest)?.[1];
      return `<figure><img src="${P2_IMG}/${file}" alt="${alt}"${w ? ` width="${w}"` : ''}${h ? ` height="${h}"` : ''} loading="lazy"></figure>`;
    })
    .replace(/https:\/\/jblantonplumbing\.com\//g, '/')
    // the prototype's two placeholder anchors → real (dev) pages; never a dead "#…" link
    .replace(/href="#winter-guide"/g, 'href="/knowledge-hub/prepare-your-home-plumbing-for-the-chicago-cold-snap"')
    .replace(/href="#sa-34"/g, 'href="/knowledge-hub/zz-brief-233-sa-fixture"')
    .replace(/\n\s*/g, '\n')
    .trim();

  const faqs: { q: string; a: string }[] = [];
  for (const m of Array.from(pick(/<section class="faq"[^>]*>([\s\S]*?)<\/section>/).matchAll(/<summary>([\s\S]*?)<span[\s\S]*?<\/summary>\s*<p>([\s\S]*?)<\/p>/g))) {
    faqs.push({ q: text(m[1]), a: decode(m[2].trim()) });
  }
  const reviews: { quote: string; author: string; stars: number }[] = [];
  for (const m of Array.from(pick(/<section class="reviews"[^>]*>([\s\S]*?)<\/section>/).matchAll(/<blockquote>([\s\S]*?)<\/blockquote>\s*<cite>([\s\S]*?)<\/cite>/g))) {
    reviews.push({ quote: text(m[1]).replace(/^“|”$/g, ''), author: text(m[2]), stars: 5 });
  }
  const related = Array.from(
    pick(/<section class="related"[^>]*>([\s\S]*?)<\/section>/).matchAll(/href="https:\/\/jblantonplumbing\.com\/knowledge-hub\/([^"]+)"/g)
  ).map((m) => m[1]);
  return { title, dek, eyebrowDetail: eyebrow.split('·').slice(1).join('·').trim(), heroAlt, shortAnswer, tocLabels, body, faqs, reviews, related };
}

// ── The watch page, from water-heater-leaking-bottom.html (Straight Answers Template/pages) ──────────
const SA_TITLE = 'My Water Heater Is Leaking From the Bottom. Do I Need a New One?';
const SA_META = {
  metaTitle: 'Water Heater Leaking From the Bottom: Repair or Replace?',
  metaDescription:
    'We reviewed 318 jobs with a water heater leaking from the bottom. A repair was the most common fix. See where leaks start and when you need a new one.',
  // the prototype's VideoObject description
  excerpt: 'Water pooling under your water heater? We looked at 318 of our own jobs to see what people really needed, a repair or a new heater.',
};
const SA_FULL = {
  video_id: 'ylYH4Z9W-i4',
  // The prototype said 2026-12-09T07:19:25-08:00 (Pacific — Brief 233 lists it as a defect). The same
  // instant in Chicago is 09:19:25 CST; stored as Chicago local time, to the minute.
  upload_date: '2026-12-09T09:19',
  duration: 94,
  badge: '70+ calls in 6 weeks',
  short_title: 'Water Heater Leaking From the Bottom',
  category_label: 'Water Heaters',
  category_url: '/knowledge-hub/topic/water-heaters',
  short_answer:
    '<strong>Not always.</strong> A leak through the tank wall usually means a new heater, but water at the bottom often comes from the drain valve, a fitting or the relief valve pipe, and those can be fixed. In our jobs, a repair was the most common outcome, so find the source before you replace anything.',
  data_source: '318 J. Blanton jobs where this problem came up, November 2025 to October 2026.',
  bars: [
    { label: 'Valve repair or replacement', pct: 1 },
    { label: 'New tankless water heater', pct: 9 },
    { label: 'Diagnosed, no repair billed', pct: 11 },
    { label: 'New tank water heater', pct: 37 },
    { label: 'Water heater repair', pct: 42 },
  ],
  data_takeaways: [
    "A puddle under the heater doesn't always mean the tank is done.",
    'Leaks from valves, fittings and the relief valve pipe are often repairable.',
    "A leak through the tank wall usually means it's time for a new heater.",
  ],
  chapters: [
    { t: 0, label: 'The question' },
    { t: 10, label: 'The short answer' },
    { t: 20, label: 'What 318 jobs show' },
    { t: 50, label: 'Where we look first' },
    { t: 64, label: 'When you need a new heater' },
    { t: 74, label: 'What to do right now' },
  ],
  when_to_call: [
    'The water is coming from the tank body or from under the tank',
    "You can't tell where the leak starts",
    'The relief valve or its discharge pipe is dripping or letting out water',
    'The leak keeps coming back after you wipe it up',
    'You have no hot water along with the leak',
  ],
  cta_heading: 'Need help with a leaking water heater?',
  cta_text: "We'll find where the water starts and give you an upfront price before any work begins.",
  cta_button_label: 'Water heater repair',
  cta_url: '/water-heater-repair',
  job_text:
    'On this job from October 2026, the tank itself had failed. Our team removed the old heater and installed a new 50-gallon natural gas water heater.',
  job_photos: [
    { url: `${SA_IMG}/job-1.webp`, alt: 'New tank water heater installed in a basement, with its expansion tank' },
    { url: `${SA_IMG}/job-2.webp`, alt: 'Water on the floor around the base of a leaking tank water heater' },
    { url: `${SA_IMG}/job-3.webp`, alt: 'Bottom of a tank water heater, where the drain valve and fittings sit' },
  ],
  reviews: [
    {
      quote:
        'Our water heater was leaking and we needed a replacement. We were able to get an appointment first thing the next day. Ty was our plumber and was fantastic. He made sure to explain what he was doing and was very efficient!',
      author: 'Carolyn A. · Ravenswood · Apr 2026',
      avatar: '',
    },
    {
      quote: 'Clayton installed a sump pump and repaired a hot water heater leak. He completed the work in a timely manner, explained his work, and cleaned up everything!',
      author: 'Patti K. · McHenry · Jun 2026',
      avatar: '',
    },
    { quote: 'Ty, Tyler and Alex were all fantastic in helping deal with an emergency leak situation in my condo!', author: 'Farren B. · Arlington Heights · Oct 2026', avatar: '' },
  ],
  transcript: [
    [0, 'My water heater is leaking from the bottom. Do I need a new one?'],
    [3, 'Our call center logged 78 calls about it. From J. Blanton Plumbing, this is Straight Answers.'],
    [10, 'A leaking tank usually needs replacing. A leaking valve or fitting may be repairable.'],
    [15, 'Finding the source can save you from replacing a heater that only needs a repair.'],
    [20, 'We checked 318 completed jobs where the notes mentioned this problem.'],
    [25, '4 were coded as valve work and 28 ended with a new tankless heater.'],
    [30, 'In 35 we diagnosed the issue and billed no repair. A new tank heater was the outcome on 116 jobs.'],
    [38, "The most common outcome was water heater repair at 135. Here's what one customer wrote after we helped with a water heater leak."],
    [50, 'Where do we look first? Water can run down from a loose connection at the top.'],
    [55, 'A worn drain valve can drip right where the tank meets the floor.'],
    [58, 'Water can come out of this pipe when the relief valve opens. A plumber can check why it opened.'],
    [64, 'When is a repair off the table? A leak through the tank wall usually means replacement.'],
    [70, 'On this job our crew found a failed tank. We installed a new tank water heater.'],
    [74, 'If you can reach it safely, close the cold-water shutoff above the heater. Stay clear of wet electrical equipment.'],
    [81, 'A plumber can trace that puddle to its source and tell you what actually needs fixing.'],
    [86, "That's the straight answer. Book water heater service at jblantonplumbing.com."],
  ].map(([t, s]) => ({ t, text: s })),
  more: ['zz-brief-233-sa-fixture-fallbacks'],
};
const SA_FAQS = [
  {
    q: 'Why does someone need to come out if I already know I need a new one?',
    a: 'A tech checks where the leak really starts, plus the size, venting and gas line, so the quote fits your home. In our data, a repair was the most common result, not a new heater.',
  },
  {
    q: 'What affects the cost to fix or replace it?',
    a: "It depends on whether it's a repair or a new heater, the tank size and fuel, tank or tankless, any venting or gas line changes, and how easy the heater is to reach. We give you an upfront price after we see it.",
  },
  {
    q: 'Can you come tonight? We have no hot water.',
    a: 'Call us and our team will tell you the soonest opening we have. Until then, if you can reach it safely, close the cold-water shutoff above the heater and stay clear of wet electrical equipment.',
  },
];

const EMPTY_V2 = {
  dek: '',
  byline_name: '',
  image_alt: '',
  image_caption: '',
  takeaways: [] as string[],
  office: '',
  service_area: '' as const,
  service_area_label: '',
  faqs: [] as { q: string; a: string }[],
  components: [] as unknown[],
};

interface Fixture {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  image: string;
  metaTitle: string;
  metaDescription: string;
  template: 'article-p2' | 'sa-watch';
  v2: Record<string, unknown>;
  terms: { primary: string; secondary: string[]; locations: string[] };
  related: string[];
}

function buildFixtures(): Fixture[] {
  const p2 = readP2();
  return [
    {
      slug: 'zz-brief-233-p2-fixture',
      title: p2.title,
      excerpt: p2.dek,
      body: p2.body,
      image: `${P2_IMG}/hero.webp`,
      metaTitle: 'Pipe Insulation 101',
      // the prototype's meta description is a copy of the Columbus article's (a prototype defect), so the dek is used
      metaDescription: p2.dek,
      template: 'article-p2',
      v2: {
        ...EMPTY_V2,
        dek: p2.dek,
        image_alt: p2.heroAlt,
        takeaways: [p2.shortAnswer],
        faqs: p2.faqs,
        eyebrow_detail: p2.eyebrowDetail,
        toc_labels: p2.tocLabels,
        reviews: p2.reviews,
      },
      terms: { primary: 'plumbing-tips', secondary: ['seasonal'], locations: [] },
      related: p2.related,
    },
    {
      slug: 'zz-brief-233-p2-fixture-fallbacks',
      title: p2.title,
      excerpt: '',
      body: p2.body,
      image: '',
      metaTitle: 'Pipe Insulation 101 (fallbacks)',
      metaDescription: '',
      template: 'article-p2',
      v2: { ...EMPTY_V2 },
      terms: { primary: 'plumbing-tips', secondary: [], locations: [] },
      related: [],
    },
    {
      slug: 'zz-brief-233-sa-fixture',
      title: SA_TITLE,
      excerpt: SA_META.excerpt,
      body: '',
      image: '',
      metaTitle: SA_META.metaTitle,
      metaDescription: SA_META.metaDescription,
      template: 'sa-watch',
      v2: { ...EMPTY_V2, faqs: SA_FAQS, sa: SA_FULL },
      terms: { primary: 'straight-answers', secondary: ['water-heaters'], locations: [] },
      related: ['5-signs-you-need-to-call-an-emergency-plumber', 'what-causes-pipes-to-burst'],
    },
    {
      slug: 'zz-brief-233-sa-fixture-fallbacks',
      title: SA_TITLE,
      excerpt: '',
      body: '',
      image: '',
      metaTitle: '',
      metaDescription: '',
      template: 'sa-watch',
      v2: {
        ...EMPTY_V2,
        sa: { video_id: SA_FULL.video_id, upload_date: SA_FULL.upload_date, short_answer: SA_FULL.short_answer },
      },
      terms: { primary: 'straight-answers', secondary: [], locations: [] },
      related: [],
    },
  ];
}

async function main(): Promise<number> {
  const url = new URL(process.env.DATABASE_URL ?? '');
  console.log(`brief-233-fixtures — ${REMOVE ? 'REMOVE' : 'CREATE'} — ${COMMIT ? 'COMMIT' : 'DRY RUN'} — database host ${url.host}, db ${url.pathname.slice(1)}\n`);
  if (!LOCAL_HOSTS.has(url.hostname)) {
    console.error(`REFUSED: DATABASE_URL host "${url.hostname}" is not this machine. These fixtures are for the local dev database only.`);
    return 1;
  }
  const pool = (await import('../../src/lib/db')).default as unknown as Pool;
  const { sanitizeArticleBodyHtml } = await import('../../src/lib/cms/sanitize');
  const { sanitizeArticleV2Content } = await import('../../src/lib/cms/article-v2-sanitize');
  const { writeArticleTerms, writeArticleRelated } = await import('../../src/lib/cms/kh-taxonomy');
  const c = await pool.connect();
  try {
    await c.query('BEGIN');
    if (REMOVE) {
      const rows = (await c.query<{ id: number; slug: string }>(`SELECT id, slug FROM cms_articles WHERE slug = ANY($1)`, [FIXTURE_SLUGS])).rows;
      for (const r of rows) {
        await c.query(`DELETE FROM cms_article_terms WHERE article_id = $1`, [r.id]);
        await c.query(`DELETE FROM cms_article_related WHERE article_id = $1 OR related_article_id = $1`, [r.id]);
        await c.query(`DELETE FROM cms_articles WHERE id = $1`, [r.id]);
        console.log(`  - /knowledge-hub/${r.slug} (id ${r.id})`);
      }
      const d = await c.query(`DELETE FROM page_drafts WHERE page_type = 'article' AND page_slug = ANY($1)`, [FIXTURE_SLUGS]);
      await c.query(`DELETE FROM page_changelog WHERE page_slug = ANY($1)`, [FIXTURE_SLUGS]).catch(() => undefined);
      console.log(`  - ${d.rowCount} version(s)`);
      if (!rows.length) console.log('  nothing to remove');
    } else {
      const author = (await c.query<{ id: number }>(`SELECT id FROM cms_users ORDER BY id LIMIT 1`)).rows[0];
      if (!author) throw new Error('no cms_users row');
      for (const f of buildFixtures()) {
        const exists = (await c.query(`SELECT id FROM cms_articles WHERE slug = $1`, [f.slug])).rows[0];
        if (exists) {
          console.log(`  = /knowledge-hub/${f.slug} exists (id ${exists.id}) — left as is (run --remove first to rebuild)`);
          continue;
        }
        const body = sanitizeArticleBodyHtml(f.body);
        const v2 = sanitizeArticleV2Content(f.v2);
        const content = {
          title: f.title,
          excerpt: f.excerpt,
          body,
          image: f.image,
          terms: f.terms,
          related: f.related,
          template: f.template,
          v2,
          metaTitle: f.metaTitle,
          metaDescription: f.metaDescription,
        };
        const id = (
          await c.query<{ id: number }>(
            `INSERT INTO cms_articles (slug, title, excerpt, body, image, status, meta_title, meta_description, created_by, updated_by, updated_at, template, v2)
             VALUES ($1, $2, $3, $4, $5, 'published', $6, $7, $8, $8, NOW(), $9, $10) RETURNING id`,
            [f.slug, f.title, f.excerpt, JSON.stringify({ html: body }), f.image, f.metaTitle, f.metaDescription, author.id, f.template, JSON.stringify(v2)]
          )
        ).rows[0].id;
        const t = await writeArticleTerms(c, id, f.terms);
        const r = await writeArticleRelated(c, id, f.related);
        await c.query(
          `INSERT INTO page_drafts (page_type, page_slug, label, content, created_by, is_published, published_at)
           VALUES ('article', $1, 'Version 1 — Brief 233 dev fixture', $2, $3, TRUE, NOW())`,
          [f.slug, JSON.stringify(content), author.id]
        );
        console.log(
          `  + /knowledge-hub/${f.slug} (id ${id}, ${f.template}) — body ${body.length} chars, ${v2.faqs.length} FAQ, tags ${[f.terms.primary, ...f.terms.secondary].join(', ')}` +
            `${t.unknown.length ? ` (unknown: ${t.unknown.join(', ')})` : ''}, related ${f.related.length}${r.unknown.length ? ` (not found: ${r.unknown.join(', ')})` : ''}`
        );
      }
    }
    if (COMMIT) {
      await c.query('COMMIT');
      console.log('\nCOMMITTED');
    } else {
      await c.query('ROLLBACK');
      console.log('\nDRY RUN — rolled back (add `commit`)');
    }
    return 0;
  } catch (err) {
    await c.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    c.release();
    await pool.end();
  }
}

main().then(
  (code) => process.exit(code),
  (err) => {
    console.error(err);
    process.exit(1);
  }
);
