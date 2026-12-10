import { notFound } from 'next/navigation';
import Link from 'next/link';
import ScheduleTrigger from '@/components/schedule/ScheduleTrigger';
import { PhoneLink, PhoneNumber } from '@/components/PhoneLink';
import { KH_HUB, KNOWLEDGE_HUB } from '@/lib/content/knowledge-hub';
import { getMainPageContent } from '@/lib/cms/main-pages';
import { getGlobalSettingsCached } from '@/lib/cms/global-settings';
import { getMainPagePreview } from '@/lib/cms/preview';
import { isPageLive } from '@/lib/cms/page-status';
import PreviewBanner from '@/components/PreviewBanner';
import type { Metadata } from 'next';
import { getMainPageMeta } from '@/lib/cms/page-meta';
import { canonicalUrlFor } from '@/lib/seo';
import { parsePageParam } from '@/lib/cms/kh-taxonomy';
import { KH_TOPIC_IN_THE_COMMUNITY, KH_TOPIC_STRAIGHT_ANSWERS, khTopicHref } from '@/lib/cms/kh-taxonomy-types';
import { getFeaturedArticle } from '@/lib/cms/kh-featured';
import { getOfficeRatings, COMPANY_RATING_SLUG } from '@/lib/cms/office-ratings';
import {
  getHubCommunity,
  getHubSeasonal,
  getHubTopicCounts,
  getHubVideos,
  listHubLatest,
  type HubCard,
  type HubLatestPage,
} from '@/lib/cms/kh-hub';
import HubVideoPlayer from '@/components/kh/hub/HubVideoPlayer';
import './kh-hub.css';

export const dynamic = 'force-dynamic';

/**
 * T-003 — the Knowledge Hub landing page, as approved in Prototipos/Hub/index.html:
 *   1 hero + cover story · 2 trust stripe · 3 Right Now (season) · 4 Straight Answers (#sa) ·
 *   5 Browse by Problem · 6 Latest Articles + In the Community · 7 closing CTA.
 * Every content section reads the database (src/lib/cms/kh-hub.ts); the copy and the editor
 * defaults are KH_HUB. `?page=2…` keep working as crawlable URLs: they list the rest of Latest
 * Articles under the same heading and CTA, without the page-1 modules.
 *
 * Brief 149 (Track C): `main_pages.meta_title` / `meta_description` drive the <title> and
 * description, with the literal below as the fallback for a blank field.
 */
const STATIC_META = {
  title: 'Knowledge Hub',
  description:
    "Plumbing tips, FAQs, and helpful articles from J. Blanton Plumbing's team of Chicagoland experts.",
};

type PageProps = { searchParams: { page?: string | string[] } };

/**
 * Brief 187 (C3): `?page=n` pages are real, crawlable URLs. Each is self-canonical INCLUDING its
 * `?page=n`. Page 1 sets no `alternates`, so it keeps the root layout's canonical.
 */
export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const meta = await getMainPageMeta('knowledge-hub', STATIC_META);
  const page = parsePageParam(searchParams.page);
  if (page && page > 1) {
    return {
      title: `${meta.title} – Page ${page}`,
      description: meta.description,
      alternates: { canonical: `${canonicalUrlFor('/knowledge-hub')}?page=${page}` },
    };
  }
  return { title: meta.title, description: meta.description };
}

const BASE = '/knowledge-hub';
const pageHref = (n: number) => (n <= 1 ? BASE : `${BASE}?page=${n}`);

const CHECK = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="m8 12.3 2.7 2.7L16.2 9.5" />
  </svg>
);
const PHONE = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="20" height="20" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.68 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.32 1.85.55 2.81.68A2 2 0 0 1 22 16.92z" />
  </svg>
);

/** The "STRAIGHT ANSWERS" ribbon, verbatim from the hub prototype (cream ribbon, red type). */
function HubLockup() {
  return (
    <div className="khh-lockup">
      <svg viewBox="0 0 1410 254" role="img" aria-label="Straight Answers">
        <defs>
          <pattern id="khh-sahh" width="8" height="7" patternUnits="userSpaceOnUse">
            <line x1="0" y1="3.5" x2="8" y2="3.5" stroke="#BC0E0E" strokeWidth="1.7" />
          </pattern>
          <pattern id="khh-sahv" width="5" height="8" patternUnits="userSpaceOnUse">
            <line x1="2.5" y1="0" x2="2.5" y2="8" stroke="#BC0E0E" strokeWidth="1.3" />
          </pattern>
        </defs>
        <polygon points="0,72 200,72 200,242 0,242 54,157" fill="#F9F3EC" stroke="#BC0E0E" strokeWidth="4" strokeLinejoin="round" />
        <polygon points="0,72 200,72 200,242 0,242 54,157" fill="url(#khh-sahh)" />
        <polygon points="1410,72 1210,72 1210,242 1410,242 1356,157" fill="#F9F3EC" stroke="#BC0E0E" strokeWidth="4" strokeLinejoin="round" />
        <polygon points="1410,72 1210,72 1210,242 1410,242 1356,157" fill="url(#khh-sahh)" />
        <polygon points="140,182 200,182 200,242" fill="#BC0E0E" stroke="#BC0E0E" strokeWidth="4" strokeLinejoin="round" />
        <polygon points="1270,182 1210,182 1210,242" fill="#BC0E0E" stroke="#BC0E0E" strokeWidth="4" strokeLinejoin="round" />
        <rect x="140" y="12" width="1130" height="170" fill="#F9F3EC" stroke="#BC0E0E" strokeWidth="5" />
        <rect x="154" y="26" width="1102" height="142" fill="none" stroke="#BC0E0E" strokeWidth="2" />
        <rect x="160" y="32" width="1090" height="130" fill="none" stroke="#BC0E0E" strokeWidth="1" />
        <rect x="160" y="32" width="16" height="130" fill="url(#khh-sahv)" />
        <rect x="1234" y="32" width="16" height="130" fill="url(#khh-sahv)" />
        <rect x="176" y="151" width="1058" height="11" fill="url(#khh-sahh)" />
        <text x="705" y="128" textAnchor="middle" fontWeight="900" fontSize="100" letterSpacing="2" fill="#BC0E0E">
          STRAIGHT ANSWERS
        </text>
      </svg>
    </div>
  );
}

/** "Topic · Nov 27" — either part may be missing. */
const metaLine = (c: HubCard) => [c.topic?.name, c.date].filter(Boolean).join(' · ');

function LatestCard({ card, badge }: { card: HubCard; badge?: string }) {
  const meta = metaLine(card);
  return (
    <Link href={card.href} className={badge ? 'khh-card khh-side' : 'khh-card'}>
      <div className="khh-thumb">
        {badge && <span className="khh-badge">{badge}</span>}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={card.image} alt="" loading="lazy" />
      </div>
      {meta && <span className="khh-meta">{meta}</span>}
      <h3 className="khh-h4">{card.title}</h3>
    </Link>
  );
}

/** 1 · 2 · 3 … Next — real links; the current page is plain text. */
function Pager({ data }: { data: HubLatestPage }) {
  const { page, pageCount } = data;
  if (pageCount <= 1) return null;
  const U = KH_HUB.latest;
  const wanted = new Set([1, 2, 3, page - 1, page, page + 1, pageCount].filter((n) => n >= 1 && n <= pageCount));
  const pages = Array.from(wanted).sort((a, b) => a - b);
  return (
    <nav className="khh-pager" aria-label={U.navLabel}>
      {page > 1 && (
        <a href={pageHref(page - 1)} rel="prev">
          {U.prev}
        </a>
      )}
      {pages.map((n, i) => (
        <span key={n} className="khh-pager-item">
          {i > 0 && <span aria-hidden="true">{n - pages[i - 1] > 1 ? ' … ' : ' · '}</span>}
          {n === page ? (
            <span aria-current="page">{n}</span>
          ) : (
            <a href={pageHref(n)} aria-label={U.pageLabel(n)}>
              {n}
            </a>
          )}
        </span>
      ))}
      {page < pageCount && (
        <a href={pageHref(page + 1)} rel="next">
          {U.next}
        </a>
      )}
    </nav>
  );
}

const str = (v: unknown): string => (typeof v === 'string' ? v.trim() : '');

export default async function KnowledgeHubPage({ searchParams }: PageProps) {
  // A malformed page (`?page=0`, `?page=abc`) is a 404, not page 1: one URL per page.
  const pageNum = parsePageParam(searchParams.page);
  if (pageNum === null) notFound();
  const preview = await getMainPagePreview('knowledge-hub');

  /*
   * Brief 159 (Track D / E1) — the render gate: a page is live if and only if one of its versions
   * is Published. `notFound()` rather than a 200 with `noindex`. The session-gated preview cookie
   * wins; `isPageLive` fails OPEN on a database error.
   */
  if (!preview && !(await isPageLive('main', 'knowledge-hub'))) notFound();
  const db = preview?.content ?? (await getMainPageContent('knowledge-hub').catch(() => null));
  const d = (db ?? {}) as Record<string, unknown>;
  const settings = await getGlobalSettingsCached();
  const field = (key: string, fallback: string) => str(d[key]) || fallback;

  // The stored heading of the old hero ("KNOWLEDGE HUB") counts as not set: the approved H1 shows
  // until an editor writes a different one.
  const storedHeading = str(d.hero_heading);
  const hero = {
    eyebrow: field('hero_eyebrow', KH_HUB.hero.eyebrow),
    heading:
      storedHeading && !(KH_HUB.legacyHeadings as readonly string[]).includes(storedHeading.toLowerCase())
        ? storedHeading
        : KH_HUB.hero.heading,
    lead: field('hero_lead', KH_HUB.hero.lead),
  };

  // Latest Articles is rendered HERE, server-side, from `?page=n`. A query failure renders the
  // retryable notice (not a 500, not a 404); a well-formed page past the last one is a 404.
  let latest: HubLatestPage | null = null;
  try {
    latest = await listHubLatest(pageNum);
  } catch (err) {
    console.error('[knowledge-hub] articles unavailable:', err);
  }
  if (latest && pageNum > latest.pageCount) notFound();

  const first = pageNum === 1;
  const seasonSlugs = str(d.season_slugs)
    ? str(d.season_slugs).split(/[\s,]+/).filter(Boolean)
    : [...KH_HUB.season.slugs];
  const [featured, season, videos, counts, community, ratings] = first
    ? await Promise.all([
        getFeaturedArticle(field('featured_article_slug', KNOWLEDGE_HUB.featuredArticleSlug)),
        getHubSeasonal(seasonSlugs),
        getHubVideos(field('sa_featured_slug', KH_HUB.sa.featuredSlug)),
        getHubTopicCounts(),
        getHubCommunity(),
        getOfficeRatings(),
      ])
    : [null, [], [], new Map<string, number>(), [], new Map()];

  const company = ratings.get(COMPANY_RATING_SLUG) ?? null;
  const trust = [
    ...KH_HUB.trust.items,
    ...(company ? [KH_HUB.trust.reviews(company.ratingValue.toFixed(1), company.reviewCount.toLocaleString('en-US'))] : []),
  ];
  const [leadVideo, ...moreVideos] = videos;
  const browse = KH_HUB.browse.cards.filter((c) => (counts.get(c.topic) ?? 0) > 0);
  const seasonEyebrow = field('season_eyebrow', KH_HUB.season.eyebrow);
  const seasonHeading = field('season_heading', KH_HUB.season.heading);
  const L = KH_HUB.latest;

  const latestBody = !latest ? (
    <p className="khh-note">
      {L.error} <a href={pageHref(pageNum)}>{L.retry}</a>
    </p>
  ) : latest.articles.length === 0 ? (
    <p className="khh-note">{L.empty}</p>
  ) : null;

  return (
    <div className="kh-hub">
      {preview && <PreviewBanner label={preview.meta.label} creatorName={preview.meta.creator_name} editorUrl="/admin/knowledge-hub" liveUrl="/knowledge-hub" draftId={preview.meta.id} pageType="main" pageSlug="knowledge-hub" />}

      {/* 1 HERO */}
      <section className="khh-sec khh-sec-hero">
        <div className={featured ? 'khh-wrap khh-hero' : 'khh-wrap khh-hero khh-hero-solo'}>
          <div>
            <span className="khh-eb">{hero.eyebrow}</span>
            <h1 className="khh-h1">{hero.heading}</h1>
            {first && <p className="khh-lead">{hero.lead}</p>}
            {first && leadVideo && (
              <a className="khh-more" href="#sa">
                {KH_HUB.hero.saLink} →
              </a>
            )}
          </div>
          {featured && (
            <Link className="khh-cover" href={featured.href}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="khh-cover-img" src={featured.image} alt={featured.imageAlt} fetchPriority="high" />
              <span className="khh-meta">
                {[KH_HUB.hero.featuredLabel, featured.topic?.name].filter(Boolean).join(' · ')}
              </span>
              <h2 className="khh-h3">{featured.title}</h2>
              <span className="khh-small">
                {featured.readMinutes} {KH_HUB.hero.minRead} ·{' '}
              </span>
              <span className="khh-more khh-more-blue">{KH_HUB.hero.readStory} →</span>
            </Link>
          )}
        </div>
      </section>

      {first && (
        <>
          {/* 2 TRUST */}
          <section className="khh-trust" aria-label={KH_HUB.trust.label}>
            <ul>
              {trust.map((t) => (
                <li key={t}>
                  {CHECK}
                  {t}
                </li>
              ))}
            </ul>
          </section>

          {/* 3 RIGHT NOW — the Seasonal topic */}
          {season.length > 0 && (
            <section className="khh-sec">
              <div className="khh-wrap">
                <span className="khh-eb">{seasonEyebrow}</span>
                <h2 className="khh-h2">{seasonHeading}</h2>
                <div className={`khh-bento khh-bento-${season.length}`}>
                  {season.map((s, i) => (
                    <Link key={s.slug} className={i === 0 ? 'khh-tile khh-tile-big' : 'khh-tile khh-tile-sm'} href={s.href}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="khh-tile-img" src={s.image} alt="" loading="lazy" />
                      <div className="khh-cap">
                        <span className="khh-meta">
                          {String(i + 1).padStart(2, '0')}
                          {i === 0 ? ` · ${KH_HUB.season.startHere}` : ''}
                        </span>
                        <h3 className={i === 0 ? 'khh-h3' : 'khh-h4'}>{s.title}</h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 4 STRAIGHT ANSWERS — the published watch pages. The #sa anchor is what watch pages link to. */}
          {leadVideo && (
            <section className="khh-sec khh-dark" id="sa">
              <div className="khh-wrap">
                <HubLockup />
                <h2 className="khh-h2">{KH_HUB.sa.heading}</h2>
                <div className={moreVideos.length ? 'khh-sa' : 'khh-sa khh-sa-solo'}>
                  <div>
                    <HubVideoPlayer videoId={leadVideo.videoId} title={leadVideo.title} image={leadVideo.image} label={KH_HUB.sa.playLabel(leadVideo.title)} />
                    <h3 className="khh-h3 khh-sa-title">
                      <Link href={leadVideo.href}>{leadVideo.title}</Link>
                    </h3>
                    {leadVideo.hook && <p className="khh-sa-hook">{leadVideo.hook}</p>}
                    <Link className="khh-more" href={leadVideo.href}>
                      {KH_HUB.sa.readAnswer} →
                    </Link>
                  </div>
                  <div>
                    {moreVideos.length > 0 && (
                      <div className="khh-sa-list">
                        {moreVideos.map((v) => (
                          <Link key={v.slug} href={v.href}>
                            <div className="khh-sa-thumb" style={v.image ? { backgroundImage: `url(${JSON.stringify(v.image)})` } : undefined} />
                            <span className="khh-h4">{v.title}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                    <Link className="khh-more khh-sa-all" href={khTopicHref(KH_TOPIC_STRAIGHT_ANSWERS)}>
                      {KH_HUB.sa.seeAll} →
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 5 BROWSE BY PROBLEM — the prototype's areas, each on an existing topic */}
          {browse.length > 0 && (
            <section className="khh-sec khh-sand">
              <div className="khh-wrap">
                <span className="khh-eb">{KH_HUB.browse.eyebrow}</span>
                <h2 className="khh-h2">{KH_HUB.browse.heading}</h2>
                <div className="khh-bp">
                  {browse.map((c) => (
                    <Link key={c.title} className="khh-bp-card" href={khTopicHref(c.topic)}>
                      <h3 className="khh-h4">{c.title}</h3>
                      <span className="khh-small">{c.blurb}</span>
                      <span className="khh-cnt">{KH_HUB.browse.count(counts.get(c.topic) ?? 0)} →</span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {/* 6 LATEST + IN THE COMMUNITY */}
      {first ? (
        <section className="khh-sec" id="latest">
          <div className={community.length ? 'khh-wrap khh-lc' : 'khh-wrap khh-lc khh-lc-solo'}>
            <div className="khh-lc-h khh-lc-main">
              <span className="khh-eb">{L.eyebrow}</span>
              <h2 className="khh-h2">{L.heading}</h2>
            </div>
            {community.length > 0 && (
              <div className="khh-lc-h khh-side">
                <span className="khh-eb">{KH_HUB.community.eyebrow}</span>
                <h2 className="khh-h2">{KH_HUB.community.heading}</h2>
              </div>
            )}
            {latestBody ? (
              <div className="khh-lc-main">{latestBody}</div>
            ) : (
              /* Row by row: two articles, then that row's community card (the prototype's source order). */
              [0, 1].flatMap((row) => [
                ...(latest?.articles.slice(row * 2, row * 2 + 2) ?? []).map((a) => <LatestCard key={a.slug} card={a} />),
                ...(community[row] ? [<LatestCard key={community[row].slug} card={community[row]} badge={KH_HUB.community.badge} />] : []),
              ])
            )}
            <div className="khh-lc-foot khh-lc-main">
              {latest && latest.pageCount > 1 && (
                <a className="khh-more" href={pageHref(2)}>
                  {L.more} →
                </a>
              )}
              {latest && <Pager data={latest} />}
            </div>
            {community.length > 0 && (
              <p className="khh-lc-foot khh-side">
                <Link className="khh-more" href={khTopicHref(KH_TOPIC_IN_THE_COMMUNITY)}>
                  {KH_HUB.community.seeAll} →
                </Link>
              </p>
            )}
          </div>
        </section>
      ) : (
        <section className="khh-sec khh-sec-list" id="latest">
          <div className="khh-wrap">
            <span className="khh-eb">{L.eyebrow}</span>
            <h2 className="khh-h2">{L.heading}</h2>
            {latestBody ?? <div className="khh-grid">{latest?.articles.map((a) => <LatestCard key={a.slug} card={a} />)}</div>}
            <div className="khh-lc-foot">{latest && <Pager data={latest} />}</div>
          </div>
        </section>
      )}

      {/* 7 CTA — the location pages' closing block */}
      <section className="khh-sec khh-final" style={{ backgroundImage: `linear-gradient(rgba(241,232,220,.88),rgba(241,232,220,.88)),url(${KH_HUB.cta.image})` }}>
        <div className="khh-wrap khh-final-grid">
          <div>
            <span className="khh-eb">{KH_HUB.cta.eyebrow}</span>
            <h2 className="khh-h2">{KH_HUB.cta.heading}</h2>
            <p className="khh-final-body">{KH_HUB.cta.body}</p>
          </div>
          <div className="khh-final-btns">
            <PhoneLink className="khh-btn khh-btn-fill" href={settings.phoneHref} display={settings.phoneDisplay}>
              {PHONE}
              {KH_HUB.cta.call} <PhoneNumber value={settings.phoneDisplay} />
            </PhoneLink>
            <ScheduleTrigger as="button" className="khh-btn khh-btn-line" label={KH_HUB.cta.schedule} />
          </div>
        </div>
      </section>
    </div>
  );
}
