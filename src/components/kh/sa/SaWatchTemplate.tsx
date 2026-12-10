import Link from 'next/link';
import { PhoneLink, PhoneNumber } from '@/components/PhoneLink';
import SaLockup from '@/components/kh/sa/SaLockup';
import SaWatchClient from '@/components/kh/sa/SaWatchClient';
import { SITE } from '@/lib/site';
import { renderCmsInline, sanitizeCmsInlineHtml } from '@/lib/cms/sanitize';
import { officeRegion } from '@/lib/cms/offices';
import type { GlobalSettings, RegionalPhones } from '@/lib/cms/global-settings';
import { FALLBACK_ARTICLE_IMAGE } from '@/lib/cms/related-articles';
import { breadcrumbListJsonLd } from '@/lib/schema/breadcrumb-list';
import { saVideoObject, YOUTUBE_PLAYER_ORIGIN } from '@/lib/schema/straight-answers';
import { khFaqPageJsonLd, khFaqPageScript } from '@/lib/schema/kh-faq-page';
import {
  SA_DEFAULT_CATEGORY_URL,
  formatClock,
  formatShortDate,
  parseLocalDateTime,
  parseYouTubeId,
  type SaContent,
} from '@/lib/cms/straight-answers';
import type { ArticleV2Content } from '@/lib/cms/article-v2';
import { khTopicHref, type ArticleTermsDisplay } from '@/lib/cms/kh-taxonomy-types';
import type { KhCrumb } from '@/lib/cms/kh-crumbs';
import type { KhArticleCard } from '@/lib/cms/kh-taxonomy';
import type { SaCard } from '@/lib/cms/kh-straight-answers';

/**
 * Brief 233 (Track D) — the Straight Answers watch page ('sa-watch').
 *
 * Design: Prototipos/Straight Answers Template/pages/water-heater-leaking-bottom.html (+ sa.css).
 * Section ORDER: the PROTOTYPE's (Marketing rule, 2026-12-09: an approved HTML prototype outranks any
 * spec, SA_Page_Spec.md §3 included — follow it as is; ask before departing from it):
 *   red band (lockup · crumbs · badge · H1) → video → meta line
 *   → in this video (chapters) → the short answer → what our data shows → when to call
 *   → a real job → what homeowners say → FAQs + transcript (closed)   [these three are .sec.sub]
 *   → service CTA → more Straight Answers (≤3 watch pages, then 2 articles from the thematic topic
 *     in the same block — T-002) → 72px before the footer (the prototype's)
 * Empty sections are omitted.
 *
 * Every field is structured (v2.sa, straight-answers.ts) and rendered by React; the short answer and
 * the FAQ answers are the inline subset (bold/italic/link) — the body allow-list is not involved.
 * The video iframe is in the initial HTML (`?enablejsapi=1&rel=0`, title = H1) so the chapters can
 * seek it (SaWatchClient). No link is ever "#": the meta category falls back to /knowledge-hub#sa, the
 * CTA's service button is not rendered without a URL, a More card only for a published watch page.
 *
 * PHONES: PhoneLink/PhoneNumber with the Brief 192 regional rule; the root is data-wc-ignore.
 * SCHEMA: one VideoObject (saVideoObject) + the one BreadcrumbList + (T-004) one FAQPage built from the
 * visible FAQ when the page shows one; never BlogPosting, Review or AggregateRating.
 */

const UI = {
  breadcrumb: 'Breadcrumb',
  video: (n: string) => `${n} video`,
  chapters: 'In this video',
  shortAnswer: 'The short answer',
  dataHeading: 'What our data shows',
  whenHeading: 'When to call a plumber',
  ctaEyebrow: '24/7 local plumbers',
  ctaHeadingFallback: 'Make a Good Call.',
  ctaTextFallback: 'Talk to a local plumber, day or night. You get a flat rate before any work begins.',
  call: 'Call',
  jobLabel: 'Proof from real jobs',
  jobHeading: 'A real job from our team',
  reviewsHeading: 'What homeowners say',
  fiveStars: '5 stars',
  faqHeading: 'Questions callers ask us',
  transcript: 'Read the transcript',
  moreHeading: 'More Straight Answers',
  answering: 'Answering 24/7',
} as const;

export interface SaWatchTemplateProps {
  article: { slug: string; title: string; description: string };
  /** Already sanitized (sanitizeSaContent → normalizeSa). */
  sa: SaContent;
  /** The page's FAQs (the V2 FAQ field, already sanitized). */
  v2: ArticleV2Content;
  terms: ArticleTermsDisplay;
  crumbs: KhCrumb[];
  more: SaCard[];
  related: KhArticleCard[];
  settings: GlobalSettings;
  regionalPhones: RegionalPhones;
  schema?: boolean;
}

export default function SaWatchTemplate({ article, sa, v2, terms, crumbs, more, related, settings, regionalPhones, schema = true }: SaWatchTemplateProps) {
  const office = v2.office ? settings.offices.find((o) => o.slug === v2.office) ?? null : null;
  const regional = office && officeRegion(office) === 'central-ohio' ? regionalPhones.centralOhioPhoneDisplay.trim() : '';
  const phoneDisplay = regional || settings.phoneDisplay;
  const phoneHref = regional ? regionalPhones.centralOhioPhoneHref.trim() || `tel:${regional}` : settings.phoneHref;
  const tokenSettings: GlobalSettings = { ...settings, phoneDisplay };
  const inline = (html: string) => renderCmsInline(sanitizeCmsInlineHtml(html), tokenSettings);

  const videoId = parseYouTubeId(sa.video_id);
  const video = schema ? saVideoObject({ title: article.title, description: article.description, sa }) : null;
  const crumbJsonLd = breadcrumbListJsonLd(crumbs, SITE.baseUrl);
  // Visible trail: Knowledge Hub › Straight Answers › {short title} (the prototype's — no Home).
  const visible = crumbs.slice(1);

  // Meta line: category (its topic page) · YouTube date · length.
  const thematic = terms.secondary[0] ?? null;
  const categoryLabel = sa.category_label || thematic?.name || '';
  const categoryHref = sa.category_url || (thematic ? khTopicHref(thematic.slug) : SA_DEFAULT_CATEGORY_URL);
  const uploaded = parseLocalDateTime(sa.upload_date);
  const metaParts = [
    categoryLabel ? (
      <Link key="c" href={categoryHref}>
        {categoryLabel}
      </Link>
    ) : null,
    uploaded ? (
      <time key="d" dateTime={uploaded.slice(0, 10)}>
        {formatShortDate(uploaded)}
      </time>
    ) : null,
    sa.duration > 0 ? <span key="l">{UI.video(formatClock(sa.duration))}</span> : null,
  ].filter(Boolean);

  const faqs = v2.faqs.filter((f) => f.q).map((f) => ({ q: f.q, a: f.a ? inline(f.a) : '' }));
  // T-004: one FAQPage from the FAQ as rendered below (null when no row shows a question and an answer).
  const faqJsonLd = schema ? khFaqPageJsonLd(faqs) : null;
  const hasData = sa.data_source || sa.bars.length || sa.data_takeaways.length;
  const hasJob = sa.job_text || sa.job_photos.length;

  return (
    <div className="sa-watch" data-wc-ignore="">
      {video && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(video) }} />}

      <div className="cband">
        <div className="wrap">
          <div className="pl">
            <div className="top3">
              <SaLockup />
            </div>
            <nav className="crumbs" aria-label={UI.breadcrumb}>
              {visible.map((c, i) => {
                const last = i === visible.length - 1;
                return (
                  <span key={`${c.href}-${i}`}>
                    {last ? <span aria-current="page">{c.label}</span> : <Link href={c.href}>{c.label}</Link>}
                    {!last && ' › '}
                  </span>
                );
              })}
              {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbJsonLd) }} />}
              {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: khFaqPageScript(faqJsonLd) }} />}
            </nav>
            {sa.badge && <span className="badge">{sa.badge}</span>}
            <h1>{article.title}</h1>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="pl lift">
          {videoId && (
            <div className="player">
              <iframe
                src={`${YOUTUBE_PLAYER_ORIGIN}/embed/${videoId}?enablejsapi=1&rel=0`}
                id="yt"
                title={article.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          )}
          {metaParts.length > 0 && (
            <p className="meta">
              {metaParts.map((p, i) => (
                <span key={i}>
                  {i > 0 && ' · '}
                  {p}
                </span>
              ))}
            </p>
          )}
        </div>
      </div>

      <div className="wrap">
        <div className="col">
          {sa.chapters.length > 0 && (
            <section className="sec">
              <div className="label" style={{ color: 'var(--muted)' }}>
                {UI.chapters}
              </div>
              <ol className="chap">
                {sa.chapters.map((c, i) => (
                  <li key={i} className={i === 0 ? 'on' : undefined} data-t={c.t} tabIndex={0} role="button">
                    <b>{formatClock(c.t)}</b>
                    {c.label}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {sa.short_answer && (
            <section className="sec">
              <div className="answer">
                <div className="label">{UI.shortAnswer}</div>
                <p dangerouslySetInnerHTML={{ __html: inline(sa.short_answer) }} />
              </div>
            </section>
          )}

          {hasData ? (
            <section className="sec">
              <h2>{UI.dataHeading}</h2>
              {sa.data_source && <p className="src">{sa.data_source}</p>}
              {sa.bars.length > 0 && (
                <ul className="bars">
                  {sa.bars.map((b, i) => (
                    <li key={i}>
                      <span>{b.label}</span>
                      <i>
                        <u style={{ width: `${b.pct}%` }}></u>
                      </i>
                      <em>{b.pct}%</em>
                    </li>
                  ))}
                </ul>
              )}
              {sa.data_takeaways.length > 0 && (
                <ul className="ticks" style={{ marginTop: 14 }}>
                  {sa.data_takeaways.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              )}
            </section>
          ) : null}

          {sa.when_to_call.length > 0 && (
            <section className="sec">
              <h2>{UI.whenHeading}</h2>
              <ul className="ticks">
                {sa.when_to_call.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </section>
          )}

          {hasJob ? (
            <section className="sec sub">
              <div className="label" style={{ color: 'var(--muted)' }}>
                {UI.jobLabel}
              </div>
              <h2>{UI.jobHeading}</h2>
              {sa.job_text && <p>{sa.job_text}</p>}
              {sa.job_photos.length > 0 && (
                <div className="photos">
                  {sa.job_photos.map((p, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={i} src={p.url} alt={p.alt} loading="lazy" />
                  ))}
                </div>
              )}
            </section>
          ) : null}

          {sa.reviews.length > 0 && (
            <section className="sec sub">
              <h2>{UI.reviewsHeading}</h2>
              <div className="reviews">
                {sa.reviews.map((r, i) => (
                  <blockquote key={i}>
                    <div className="stars" aria-label={UI.fiveStars}>
                      ★★★★★
                    </div>
                    {`“${r.quote}”`}
                    {r.author && (
                      <cite>
                        {r.avatar && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={r.avatar} alt="" width={32} height={32} loading="lazy" />
                        )}
                        {r.author}
                      </cite>
                    )}
                  </blockquote>
                ))}
              </div>
            </section>
          )}

          {(faqs.length > 0 || sa.transcript.length > 0) && (
            <section className="sec sub">
              {faqs.length > 0 && (
                <div className="faq">
                  <h2>{UI.faqHeading}</h2>
                  {faqs.map((f, i) => (
                    <details key={i}>
                      <summary>{f.q}</summary>
                      {f.a && <p dangerouslySetInnerHTML={{ __html: f.a }} />}
                    </details>
                  ))}
                </div>
              )}
              {sa.transcript.length > 0 && (
                <div className="faq tr" style={faqs.length ? { marginTop: 32 } : undefined}>
                  <details>
                    <summary>{UI.transcript}</summary>
                    <ol>
                      {sa.transcript.map((l, i) => (
                        <li key={i}>
                          <b>{formatClock(l.t)}</b>
                          <span>{l.text}</span>
                        </li>
                      ))}
                    </ol>
                  </details>
                </div>
              )}
            </section>
          )}
        </div>
      </div>

      <section className="cta">
        <div>
          <div className="label">{UI.ctaEyebrow}</div>
          <h2>{sa.cta_heading || UI.ctaHeadingFallback}</h2>
          <p>{sa.cta_text || UI.ctaTextFallback}</p>
          {/* T-002: the two buttons in a row with a real gap; stacked, same width, on mobile */}
          <div className="cta-btns">
            <PhoneLink className="btn p" href={phoneHref} display={phoneDisplay}>
              {UI.call} <PhoneNumber value={phoneDisplay} />
            </PhoneLink>
            {sa.cta_url && sa.cta_button_label && (
              <Link className="btn o" href={sa.cta_url}>
                {sa.cta_button_label}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* T-002: ONE closing block — the other watch pages, then (same section, no second heading)
          two articles from this page's thematic topic. */}
      {(more.length > 0 || related.length > 0) && (
        <section className="wrap more-sec">
          <h2>{UI.moreHeading}</h2>
          {more.length > 0 && (
            <div className="more">
              {more.map((m) => (
                <article key={m.href}>
                  <Link href={m.href}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.image || FALLBACK_ARTICLE_IMAGE} alt="" loading="lazy" />
                    {(m.category || m.duration > 0) && (
                      <small>{[m.category, m.duration > 0 ? formatClock(m.duration) : ''].filter(Boolean).join(' · ')}</small>
                    )}
                    <h3>{m.title}</h3>
                  </Link>
                </article>
              ))}
            </div>
          )}
          {related.length > 0 && (
            <div className="more more-articles">
              {related.map((r) => (
                <article key={r.href}>
                  <Link href={r.href}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.image || FALLBACK_ARTICLE_IMAGE} alt="" loading="lazy" />
                    {r.topic && <small>{r.topic.name}</small>}
                    <h3>{r.title}</h3>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      <PhoneLink className="pill" href={phoneHref} display={phoneDisplay}>
        <i aria-hidden="true"></i>
        {UI.answering}{' '}
        <small>
          · <PhoneNumber value={phoneDisplay} />
        </small>
      </PhoneLink>

      <SaWatchClient />
    </div>
  );
}
