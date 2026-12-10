import Link from 'next/link';
import { Fragment } from 'react';
import TopicServiceLink from '@/components/kh/TopicServiceLink';
import EditorialArticleClient from '@/components/kh/EditorialArticleClient';
import V2Block, { Check } from '@/components/kh/v2-blocks/V2Blocks';
import ScheduleTrigger from '@/components/schedule/ScheduleTrigger';
import { PhoneLink, PhoneNumber } from '@/components/PhoneLink';
import { SITE } from '@/lib/site';
import { BRAND_SUFFIX } from '@/lib/seo';
import { renderCmsInline, sanitizeCmsInlineHtml } from '@/lib/cms/sanitize';
import { renderRatingField, resolveTokens, type RatingFigures } from '@/lib/cms/tokens';
import { formatOfficeAddress, officeRegion, type CmsOffice } from '@/lib/cms/offices';
import type { GlobalSettings, RegionalPhones } from '@/lib/cms/global-settings';
import { FALLBACK_ARTICLE_IMAGE } from '@/lib/cms/related-articles';
import { breadcrumbListJsonLd } from '@/lib/schema/breadcrumb-list';
import { khFaqPageJsonLd, khFaqPageScript } from '@/lib/schema/kh-faq-page';
import { isLiveBreadcrumbRoute } from '@/lib/content/service-taxonomy';
import { CHICAGOLAND, CHICAGOLAND_GROUPS, COLUMBUS_REGION, OHIO_GROUPS, type CityGroup } from '@/lib/content/locations-regions';
import { NDC_RAIL_CARD } from '@/lib/content/ndc';
import { buildV2Body, componentWordCount, countWords, htmlToText, type V2TocItem } from '@/lib/cms/article-v2-body';
import {
  DEFAULT_BYLINE_NAME,
  bylineInitials,
  readMinutes,
  type ArticleV2Component,
  type ArticleV2Content,
} from '@/lib/cms/article-v2';
import { crumbTopic, type KhCrumb } from '@/lib/cms/kh-crumbs';
import {
  KH_TOPIC_IN_THE_COMMUNITY,
  KH_TOPIC_SEASONAL,
  khAreaHref,
  khTopicHref,
  type ArticleTermsDisplay,
} from '@/lib/cms/kh-taxonomy-types';
import type { KhArticleCard } from '@/lib/cms/kh-taxonomy';

/**
 * Brief 233 (Tracks B + C) — the two new Knowledge Hub article designs, one server template:
 *
 *   'e2'  In the Community (E2) — Prototipos/Article Template/05_iterations/variantes/E2-lectura-continua.html
 *         masthead (crumbs · chips · H1 · dek · byline · hero) → one reading column
 *         (key takeaways · "On this page" · body · FAQ) → final CTA → related → call pill
 *   'p2'  Guide (P2)            — …/P2-portada.html (+ P2-winter-guide.html's checklist, P2-5-signs.html)
 *         cover masthead (photo + panel) → TOC | column (short answer · body · FAQ · reviews) | rail
 *         → final CTA → related → mobile call bar
 *
 * Both render the Article V2 fields (cms_articles.v2, Brief 190) — switching a post between V2,
 * E2 and P2 loses nothing — plus P2's optional extras (eyebrow detail, TOC short labels, reviews,
 * the checklist component). Every visible string comes from the article, its tags, Global
 * Settings / office_ratings, shared data, or the fixed UI labels in `UI` (the prototypes' own
 * template copy). Sections with no content are omitted, never rendered empty.
 *
 * PHONES: every number is PhoneLink/PhoneNumber (WhatConverts swaps the DEFAULT number only) with
 * the Brief 192 regional rule — the Central Ohio phone when the article's office is in Central
 * Ohio, else the main phone. The root carries data-wc-ignore (the vendor DOM fallback never reads
 * a regional number as the default). The prototypes' hard-coded numbers are never printed.
 *
 * TAGS (Marketing, 2026-12-09 — replaces decision 1): two chips sit ABOVE the H1, where the text
 * eyebrow was, and nowhere else. E2: "In the Community" + one location (city, else region). P2:
 * Seasonal (else the primary topic) + the other topic. Styled by `.ed-chips` in the two CSS files.
 * P2's `eyebrow_detail` field is still stored but no longer printed.
 *
 * The CSS (article-e2.css / article-p2.css) is code-split through EditorialArticleClient (gotcha 25).
 */

export type EditorialVariant = 'e2' | 'p2';

const UI = {
  skip: 'Skip to article',
  breadcrumb: 'Breadcrumb',
  by: 'By',
  minRead: 'min read',
  updated: 'Updated',
  onThisPage: 'On this page',
  keyTakeaways: 'Key takeaways',
  shortAnswer: 'The short answer',
  introduction: 'Introduction',
  faqHeading: 'Frequently asked questions',
  faqToc: 'FAQ',
  inTheCommunity: 'In the Community',
  chipsLabel: 'Article topics and locations',
  reviewsHeading: 'What homeowners say',
  /** Brief 221 tokens: no company row → the line is omitted, never a raw {{…}}. */
  reviewsRating: '{{company_rating}} stars · {{company_review_count}} Google reviews across all locations',
  stars: (n: number) => `${n} stars`,
  railLabel: 'Get help',
  answering: 'Answering 24/7',
  officeSuffix: 'office',
  bothRegions: 'Chicagoland & Central Ohio',
  helpBody: 'Talk to a local plumber, day or night. You get a flat rate before any work begins.',
  ndcBodyP2: 'Our home plumbing membership. Two maintenance visits a year catch weak spots like these before winter.',
  callNow: 'Call now',
  scheduleOnline: 'Schedule online',
  schedule: 'Schedule',
  call: 'Call',
  callbarLabel: 'Call J. Blanton Plumbing',
  callbarOfficeLabel: (office: string) => `Contact the ${office} office`,
  finalEyebrow: '24/7 local plumbers',
  finalHeading: 'Make a Good Call.',
  finalBody: 'Talk to a local plumber, day or night. You get a flat rate before any work begins.',
  mapTitle: (brand: string, address: string) => `Map of ${brand}, ${address}`,
  directions: 'Get directions',
  directionsNewTab: ' (opens Google Maps in a new tab)',
  communitiesDefault: (count: number, region: string) => `See all ${count} communities we serve in ${region}`,
  relatedHeading: 'Related articles',
  readArticle: 'Read article',
  allArticles: 'All Knowledge Hub articles',
  allArticlesHref: '/knowledge-hub',
  checkDone: (n: number) => ({ of: ' of ', done: ' done', total: n }),
} as const;

const SERVICE_AREAS: Record<'columbus' | 'chicagoland', { label: string; groups: readonly CityGroup[] }> = {
  columbus: { label: COLUMBUS_REGION.label, groups: OHIO_GROUPS },
  chicagoland: { label: CHICAGOLAND.label, groups: CHICAGOLAND_GROUPS },
};

const DATE_FMT = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', month: 'short', day: 'numeric', year: 'numeric' });
const ISO_DAY_FMT = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' });

export interface EditorialArticleTemplateProps {
  variant: EditorialVariant;
  article: { slug: string; title: string; image: string; body: string; excerpt: string };
  /** Already sanitized (sanitizeArticleV2Content). */
  v2: ArticleV2Content;
  terms: ArticleTermsDisplay;
  related: KhArticleCard[];
  crumbs: KhCrumb[];
  settings: GlobalSettings;
  regionalPhones: RegionalPhones;
  /** The BlogPosting's dates (blogPostingDates): E2 shows `published`, P2 "Updated" `modified ?? published`. */
  dates: { published: Date | null; modified: Date | null };
  /** P2 only: the company Google numbers for the reviews line (null → the line is omitted). */
  companyRating?: RatingFigures | null;
  /** false on the /review copy (no JSON-LD there, Brief 195). */
  schema?: boolean;
}

function Plus() {
  return (
    <span className="plus" aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M1 6h10" />
        <path className="v" d="M6 1v10" />
      </svg>
    </span>
  );
}

function TocList({ items }: { items: V2TocItem[] }) {
  return (
    <>
      {items.map((t) => (
        <li key={t.id}>
          <a href={`#${t.id}`}>{t.label}</a>
        </li>
      ))}
    </>
  );
}

/** P2 (P2-winter-guide.html): the interactive checklist. Ticks are saved in this browser only. */
function Checklist({ component, plain }: { component: ArticleV2Component; plain: (s: string) => string }) {
  const groups = component.items.filter((g) => g.checklist.length > 0);
  if (!groups.length) return null;
  const total = groups.reduce((n, g) => n + g.checklist.length, 0);
  const label = UI.checkDone(total);
  return (
    <div className="ed-checklist" data-checklist={component.name}>
      <p className="check-progress" aria-live="polite">
        <span data-ck-count="">0</span>
        {label.of}
        <span>{total}</span>
        {label.done}
      </p>
      {groups.map((g, i) => (
        <Fragment key={i}>
          {g.title && <p className="check-group">{plain(g.title)}</p>}
          <ul className="checklist">
            {g.checklist.map((c, j) => (
              <li className="check" key={j}>
                <label>
                  <input type="checkbox" data-ck={`${i + 1}-${j + 1}`} />
                  <span>{plain(c)}</span>
                </label>
              </li>
            ))}
          </ul>
        </Fragment>
      ))}
      {/* T-002: the prototype's "Download printable PDF" button (optional field of the component) */}
      {component.download?.label && component.download.url && (
        <p>
          <a className="btn btn-line dl-btn" href={component.download.url} download>
            {component.download.label}
          </a>
        </p>
      )}
    </div>
  );
}

/** Letters and digits only, lowercased — for the "does the excerpt repeat the lead?" test. */
const leadKey = (s: string) =>
  s
    .toLowerCase()
    .replace(/\[(?:…|\.\.\.)\]|…|\.\.\.$/g, '')
    .replace(/[^a-z0-9]+/g, '');

/**
 * True when the excerpt repeats how the body opens: it is (the start of) the first paragraph,
 * or of the body's opening text. The second case is the WordPress auto-excerpt, which runs the
 * body's first heading straight into its first paragraph ("…Curated by J Blanton Plumbing Great
 * communities thrive…").
 */
export function isLeadRepeat(excerpt: string, bodyHtml: string): boolean {
  // A WordPress excerpt can carry the text of a <style> block from the body (post 804:
  // ".report-download-section2 { display: flex; …"). Never print that as a dek.
  if (/\{[^{}]*:[^{}]*;/.test(excerpt)) return true;
  const e = leadKey(excerpt);
  if (!e) return false;
  const same = (b: string) => {
    const n = Math.min(60, e.length, b.length);
    return n >= 20 && e.slice(0, n) === b.slice(0, n);
  };
  const firstBlock = /<(h[1-6]|p)\b[^>]*>([\s\S]*?)<\/\1>/i.exec(bodyHtml);
  if (firstBlock && same(leadKey(htmlToText(firstBlock[2])))) return true;
  const firstP = /<p\b[^>]*>([\s\S]*?)<\/p>/i.exec(bodyHtml);
  if (firstP && same(leadKey(htmlToText(firstP[1])))) return true;
  return same(leadKey(htmlToText(bodyHtml.slice(0, 4000))));
}

export default function EditorialArticleTemplate({
  variant,
  article,
  v2,
  terms,
  related,
  crumbs,
  settings,
  regionalPhones,
  dates,
  companyRating = null,
  schema = true,
}: EditorialArticleTemplateProps) {
  const p2 = variant === 'p2';
  const root = p2 ? 'article-p2' : 'article-e2';

  // ── Phone by region (Brief 192) ──
  const office: CmsOffice | null = v2.office ? settings.offices.find((o) => o.slug === v2.office) ?? null : null;
  const regional = office && officeRegion(office) === 'central-ohio' ? regionalPhones.centralOhioPhoneDisplay.trim() : '';
  const phoneDisplay = regional || settings.phoneDisplay;
  const phoneHref = regional ? regionalPhones.centralOhioPhoneHref.trim() || `tel:${regional}` : settings.phoneHref;
  const tokenSettings: GlobalSettings = { ...settings, phoneDisplay };
  const Phone = ({ className, children }: { className: string; children: React.ReactNode }) => (
    <PhoneLink className={className} href={phoneHref} display={phoneDisplay}>
      {children}
    </PhoneLink>
  );

  // ── Body ──
  const tocLabels = p2 && v2.toc_labels?.length ? new Map(v2.toc_labels.map((t) => [t.heading, t.label])) : undefined;
  const body = buildV2Body(
    article.body,
    (html) => resolveTokens(html, tokenSettings, { escape: true }).replace(/<a href="#schedule"/g, '<a class="schedule-popup" href="#schedule"'),
    { title: article.title, tocLabels, tableDataLabels: p2 }
  );
  const renderInline = (html: string) => renderCmsInline(sanitizeCmsInlineHtml(html), tokenSettings);
  const components = new Map(v2.components.map((c) => [c.name, c]));
  const faqs = v2.faqs.map((f) => ({ q: f.q, a: renderCmsInline(sanitizeCmsInlineHtml(f.a), tokenSettings) }));
  // T-004: one FAQPage from the FAQ as rendered below (null when no row shows a question and an answer).
  const faqJsonLd = schema ? khFaqPageJsonLd(faqs) : null;
  // Brief 233 fallback: fewer than 2 body H2s → no table of contents at all (an FAQ alone is not a TOC).
  const toc: V2TocItem[] = body.toc.length >= 2 ? [...body.toc, ...(faqs.length ? [{ id: 'faq', label: UI.faqToc }] : [])] : [];
  const reviews = p2 ? v2.reviews ?? [] : [];
  const ratingLine = reviews.length ? renderRatingField(UI.reviewsRating, { office: null, company: companyRating }) : '';

  const words =
    body.wordCount +
    v2.takeaways.reduce((n, t) => n + countWords(t), 0) +
    faqs.reduce((n, f) => n + countWords(f.q) + countWords(htmlToText(f.a)), 0) +
    reviews.reduce((n, r) => n + countWords(r.quote), 0) +
    body.sections
      .flatMap((sec) => sec.parts)
      .reduce((n, part) => {
        if (part.kind !== 'component') return n;
        const c = components.get(part.name);
        return c ? n + componentWordCount(c) : n;
      }, 0);
  const minutes = readMinutes(words);
  const bylineName = v2.byline_name || DEFAULT_BYLINE_NAME;

  // ── Dek (Brief 233 Track B): the V2 subtitle, else the excerpt — but never an excerpt that only
  // repeats the body's first paragraph (WordPress excerpts usually do), so that never shows twice.
  const dek = v2.dek || (isLeadRepeat(article.excerpt, article.body) ? '' : article.excerpt.trim());

  // ── Byline date: the BlogPosting's own (WordPress imports carry none → no date) ──
  const shownDate = p2 ? dates.modified ?? dates.published : dates.published;
  const dateEl = shownDate ? (
    <time dateTime={ISO_DAY_FMT.format(shownDate)}>{DATE_FMT.format(shownDate)}</time>
  ) : null;

  // ── Masthead chips (above the H1, where the text eyebrow was) ──
  // E2: "In the Community" + one location (a city when the post has one, else its region).
  // P2: Seasonal when the post carries it, else the primary topic + the post's other (thematic) topic.
  const mainTopic = crumbTopic(terms.primary, terms.secondary);
  const otherTopic =
    [terms.primary, ...terms.secondary].find((t) => t && t.slug !== mainTopic?.slug && t.slug !== KH_TOPIC_SEASONAL) ?? null;
  const location = terms.locations.find((l) => l.isCity) ?? terms.locations[0] ?? null;
  const chips: { href: string; label: string }[] = p2
    ? [mainTopic, otherTopic].filter((t): t is NonNullable<typeof t> => !!t).map((t) => ({ href: khTopicHref(t.slug), label: t.name }))
    : [
        { href: khTopicHref(KH_TOPIC_IN_THE_COMMUNITY), label: UI.inTheCommunity },
        ...(location ? [{ href: khAreaHref(location.slug), label: location.name }] : []),
      ];
  const chipList = chips.length ? (
    <ul className="ed-chips" aria-label={UI.chipsLabel}>
      {chips.map((c, i) => (
        <li key={c.href}>
          <a href={c.href} className={i === 0 ? 'kh-chip kh-chip--primary' : 'kh-chip kh-chip--location'}>
            {c.label}
          </a>
        </li>
      ))}
    </ul>
  ) : null;

  // ── Office map + service-area list (Article V2's block, unchanged) ──
  const area = v2.service_area ? SERVICE_AREAS[v2.service_area] : null;
  const areaCount = area ? area.groups.reduce((n, g) => n + g.cities.length, 0) : 0;
  const address = office ? formatOfficeAddress(office) : '';
  const mapQuery = office ? encodeURIComponent(`${BRAND_SUFFIX}, ${address}`) : '';
  const officeMapBlock =
    office || area ? (
      <div className="office-map-block">
        {office && (
          <figure className="map">
            <iframe
              title={UI.mapTitle(BRAND_SUFFIX, address)}
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
            <figcaption>
              <a className="more" href={`https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`} target="_blank" rel="noopener">
                {UI.directions}
                <span className="visually-hidden">{UI.directionsNewTab}</span>
              </a>
            </figcaption>
          </figure>
        )}
        {area && (
          <details className="communities">
            <summary>{v2.service_area_label || UI.communitiesDefault(areaCount, area.label)}</summary>
            <div className="communities-body">
              {area.groups.map((group) => (
                <details key={group.label} className="communities-group" open={group.defaultOpen}>
                  <summary>
                    {group.label} <span>({group.cities.length})</span>
                  </summary>
                  <ul>
                    {group.cities.map((city) => (
                      <li key={city.slug}>{city.name}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </details>
        )}
      </div>
    ) : null;

  // ── Breadcrumb (Brief 188 + 233 A3): the schema keeps the article as the last item; the visible
  // trail ends at the topic, which is a LINK (Marketing, Brief 233). ──
  const crumbJsonLd = breadcrumbListJsonLd(crumbs, SITE.baseUrl);
  const visibleCrumbs = crumbs.slice(0, -1);
  const crumbNav = (
    <nav className="crumbs" aria-label={UI.breadcrumb}>
      <ol>
        {visibleCrumbs.map((c, i) => (
          <li key={`${c.href}-${i}`}>{isLiveBreadcrumbRoute(c.href) ? <Link href={c.href}>{c.label}</Link> : c.label}</li>
        ))}
      </ol>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbJsonLd) }} />}
      {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: khFaqPageScript(faqJsonLd) }} />}
    </nav>
  );

  const byline = (
    <div className="byline">
      <span className="avatar" aria-hidden="true">
        {bylineInitials(bylineName)}
      </span>
      <span>
        {UI.by} <strong>{bylineName}</strong>
      </span>
      {dateEl && (
        <>
          <span aria-hidden="true">·</span>
          {p2 ? (
            <span>
              {UI.updated} {dateEl}
            </span>
          ) : (
            dateEl
          )}
        </>
      )}
      <span aria-hidden="true">·</span>
      <span>
        {minutes} {UI.minRead}
      </span>
    </div>
  );

  const masthead = p2 ? (
    <header className={article.image ? 'masthead cover' : 'masthead cover cover--no-img'}>
      {article.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="cover-img cover-photo" src={article.image} width={1376} height={768} fetchPriority="high" alt={v2.image_alt || article.title} />
      )}
      <div className="panel">
        {crumbNav}
        {chipList}
        <h1>{article.title}</h1>
        {dek && <p className="dek">{dek}</p>}
        {byline}
      </div>
    </header>
  ) : (
    <header className={article.image ? 'masthead' : 'masthead masthead--no-frame'}>
      <div className="masthead-text">
        {crumbNav}
        {chipList}
        <h1>{article.title}</h1>
        {dek && <p className="dek">{dek}</p>}
      </div>
      <div className="masthead-meta">{byline}</div>
      {article.image && (
        <figure className="frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={article.image} width={1600} height={1067} alt={v2.image_alt || article.title} fetchPriority="high" />
          {v2.image_caption && <figcaption>{v2.image_caption}</figcaption>}
        </figure>
      )}
    </header>
  );

  const takeaways =
    v2.takeaways.length > 0 ? (
      <section className="takeaways" aria-labelledby="kt">
        <p className="takeaways-label" id="kt">
          {p2 ? UI.shortAnswer : UI.keyTakeaways}
        </p>
        {p2 && v2.takeaways.length === 1 ? (
          <p style={{ margin: 0 }}>{v2.takeaways[0]}</p>
        ) : (
          <ul>
            {v2.takeaways.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        )}
      </section>
    ) : null;

  const rail = p2 ? (
    <aside className="rail" aria-label={UI.railLabel}>
      <div className="rail-stick">
        <div className="help">
          <span className="status">
            <span className="pulse" aria-hidden="true"></span>
            {UI.answering}
          </span>
          <span className="loc">{office ? `${office.name} ${UI.officeSuffix}` : UI.bothRegions}</span>
          <Phone className="num">
            <PhoneNumber value={phoneDisplay} />
          </Phone>
          <p>{UI.helpBody}</p>
          {office && (
            <address>
              {office.streetAddress}
              <br />
              {office.city}, {office.state} {office.zip}
            </address>
          )}
          <Phone className="btn btn-fill">{UI.callNow}</Phone>
          <ScheduleTrigger as="button" className="btn btn-line" label={UI.scheduleOnline} />
        </div>
        <div className="ndc">
          <p className="ndc-title">{NDC_RAIL_CARD.title}</p>
          <p>{UI.ndcBodyP2}</p>
          <ul>
            {NDC_RAIL_CARD.benefits.map((b) => (
              <li key={b}>
                <Check size={12} />
                {b}
              </li>
            ))}
          </ul>
          <Link className="btn btn-line" href={NDC_RAIL_CARD.href}>
            {NDC_RAIL_CARD.cta}
          </Link>
        </div>
      </div>
    </aside>
  ) : null;

  return (
    <div className={root} data-wc-ignore="">
      <a className="skip" href="#content">
        {UI.skip}
      </a>

      {masthead}

      <div className="body">
        {p2 && toc.length > 0 && (
          <nav className="toc" aria-labelledby="toc-label">
            <p className="rail-label" id="toc-label">
              {UI.onThisPage}
            </p>
            <ol id="toc">
              <TocList items={toc} />
            </ol>
          </nav>
        )}

        <article id="content" className="ed-main">
          {takeaways}

          {toc.length > 0 && (
            <details className="toc-m">
              <summary>{UI.onThisPage}</summary>
              <ol>
                <TocList items={toc} />
              </ol>
            </details>
          )}

          {body.sections.map((s, i) => (
            <section key={s.headingId ?? `intro-${i}`} {...(s.headingId ? { 'aria-labelledby': s.headingId } : { 'aria-label': UI.introduction })}>
              {s.parts.map((p, j) => {
                if (p.kind === 'office-map') return <Fragment key={j}>{officeMapBlock}</Fragment>;
                if (p.kind === 'component') {
                  const c = components.get(p.name);
                  if (c?.type === 'checklist') // T-002: {{phone}} resolves in a checklist line too ("Save … in your phone")
                  return p2 ? <Checklist key={j} component={c} plain={(s) => resolveTokens(s, tokenSettings)} /> : null;
                  return <V2Block key={j} component={c} renderInline={renderInline} />;
                }
                return <div key={j} dangerouslySetInnerHTML={{ __html: p.html }} />;
              })}
            </section>
          ))}

          {!body.hasMarker && officeMapBlock && <section>{officeMapBlock}</section>}

          {faqs.length > 0 && (
            <section className="faq" aria-labelledby="faq">
              <h2 id="faq">{UI.faqHeading}</h2>
              {faqs.map((f, i) => (
                <details key={i}>
                  <summary>
                    {f.q}
                    <Plus />
                  </summary>
                  {f.a && <p dangerouslySetInnerHTML={{ __html: f.a }} />}
                </details>
              ))}
            </section>
          )}

          {reviews.length > 0 && (
            <section className="reviews" aria-labelledby="rv">
              <div className="rv-head">
                <h2 id="rv">{UI.reviewsHeading}</h2>
                {ratingLine && <span>{ratingLine}</span>}
              </div>
              <ul>
                {reviews.map((r, i) => (
                  <li key={i}>
                    <span className="stars" aria-label={UI.stars(r.stars)}>
                      {'★'.repeat(r.stars)}
                    </span>
                    <blockquote>{`“${r.quote}”`}</blockquote>
                    {r.author && <cite>{r.author}</cite>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <TopicServiceLink href={terms.primary?.serviceHref} text={terms.primary?.serviceCtaText} />
        </article>

        {rail}
      </div>

      <section className="final-cta" aria-labelledby="fc">
        <div>
          <span className="eyebrow">{UI.finalEyebrow}</span>
          <h2 id="fc">{UI.finalHeading}</h2>
          <p>{UI.finalBody}</p>
          <Phone className="btn btn-fill">
            {UI.call} <PhoneNumber value={phoneDisplay} />
          </Phone>
          <ScheduleTrigger as="button" className="btn btn-line" label={UI.scheduleOnline} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="related" aria-labelledby="related">
          <h2 id="related">{UI.relatedHeading}</h2>
          <ul>
            {related.map((r) => (
              <li key={r.href}>
                <Link href={r.href}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.image || FALLBACK_ARTICLE_IMAGE} alt="" width={640} height={360} loading="lazy" decoding="async" />
                  {r.topic && <small>{r.topic.name}</small>}
                  <b>{r.title}</b>
                  <i>{UI.readArticle}</i>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="more" href={UI.allArticlesHref}>
            {UI.allArticles}
          </Link>
        </section>
      )}

      <div className="callbar" id="callbar" aria-label={office ? UI.callbarOfficeLabel(office.name) : UI.callbarLabel} role="region">
        <span className="cb-label">
          {/* T-002: two centred lines in the mobile bar (dot + "Answering 24/7", then the place); one line on desktop */}
          <span className="cb-line">
            <span className="cb-dot" aria-hidden="true"></span>
            {UI.answering}
          </span>
          <span className="cb-sep"> · </span>
          <span className="cb-where">{office ? `${office.name} ${UI.officeSuffix}` : UI.bothRegions}</span>
        </span>
        <Phone className="btn btn-fill">
          {UI.call} <PhoneNumber value={phoneDisplay} />
        </Phone>
        <ScheduleTrigger as="button" className="btn btn-line" label={UI.schedule} />
      </div>

      <EditorialArticleClient variant={variant} storageKey={`jbp-checklist-${article.slug}`} />
    </div>
  );
}
