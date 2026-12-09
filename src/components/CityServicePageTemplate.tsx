import HeroNav from '@/components/HeroNav';
import Breadcrumbs from '@/components/Breadcrumbs';
import { cityServiceCrumbs } from '@/lib/content/service-taxonomy';
import CityVideoHero from '@/components/CityVideoHero';
import CityServiceHero from '@/components/CityServiceHero';
import CityServicesAccordion from '@/components/CityServicesAccordion';
import CityServicesMenu from '@/components/CityServicesMenu';
import FaqAccordion from '@/components/FaqAccordion';
import CityLocationsGrid from '@/components/CityLocationsGrid';
import ArticleGrid from '@/components/ArticleGrid';
import GoogleReviews from '@/components/GoogleReviews';
import type { RegistryEntry } from '@/lib/content/cities/types';
import type { CityServiceContent } from '@/types/city-service';
import type { GlobalSettings } from '@/lib/cms/global-settings';
import {
  getOffice,
  getArea,
  getLocalOfficeContent,
  getGridCities,
  gridRegionFor,
} from '@/lib/content/cities';
import { DEFAULT_ARTICLE_SLUGS, getElfsightContentId } from '@/lib/content/cities/shared';
import { OHIO_ARTICLE_SLUGS } from '@/lib/content/cities/ohio-template-content';
import { getArticles } from '@/lib/articles';
import { getCityTaggedArticles } from '@/lib/cms/kh-taxonomy';
import CityMoreArticles from '@/components/kh/CityMoreArticles';
import CityPageImage from '@/components/CityPageImage';
import { isManplumberSrc } from '@/lib/images/manplumber';
import { youtubeEmbedSrc } from '@/lib/video/youtube-embed';

/**
 * Brief 232 — one media slot (the intro photo, the secondary photo).
 *
 * Fix 4: a slot whose value is a YouTube video (the WordPress `vid_XXXXXXXXXXX` convention, a
 * bare id or a YouTube URL — see youtube-embed.ts) renders the video as a lazy privacy-enhanced
 * embed instead of an `<img>` that 404s. Fix 1: the man-plumber photo is `loading="lazy"`
 * (spread only for it — `CityPageImage` is a client component, so an explicit `undefined` prop
 * would change every other page's RSC payload). Any other image renders exactly as before.
 */
function cityMediaNode(
  src: string,
  imageProps: { alt: string; 'aria-hidden'?: 'true' },
  videoTitle: string
) {
  const embed = youtubeEmbedSrc(src);
  if (embed) {
    return (
      <iframe
        src={embed}
        title={videoTitle}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    );
  }
  return (
    <CityPageImage
      src={src}
      {...imageProps}
      {...(isManplumberSrc(src) ? { loading: 'lazy' as const } : {})}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

/**
 * Replace every `{city}` token in a string with the city's display name.
 * Applied to all copy fields before render (brief-21 §"Token substitution").
 */
export function replaceCityTokens(text: string, cityName: string): string {
  return text.replace(/\{city\}/g, cityName);
}

function replaceAll(obj: CityServiceContent, cityName: string): CityServiceContent {
  const r = (s: string) => replaceCityTokens(s, cityName);
  return {
    ...obj,
    heroCallout: r(obj.heroCallout),
    seo: { title: r(obj.seo.title), description: r(obj.seo.description) },
    serviceIntro: {
      ...obj.serviceIntro,
      heading: r(obj.serviceIntro.heading),
      paragraphs: obj.serviceIntro.paragraphs.map(r),
    },
    secondarySection: {
      ...obj.secondarySection,
      heading: r(obj.secondarySection.heading),
      paragraphs: obj.secondarySection.paragraphs.map(r),
    },
  };
}

interface Props {
  city: RegistryEntry;
  service: CityServiceContent;
  settings: GlobalSettings;
}

export default async function CityServicePageTemplate({ city, service, settings }: Props) {
  const s = replaceAll(service, city.name);
  /*
   * Brief 178 (Track A2): `getOffice` now resolves through `resolveOfficeSlug`,
   * so a city whose own office exists in /admin/global-settings gets THAT
   * office's NAP here — across all ~11,000 `/{city}/{service}` pages — instead
   * of whatever the hardcoded `cityToOffice` map said. No call-site change was
   * needed; this comment exists because the behaviour changed underneath it.
   */
  const office = getOffice(city.slug, settings.offices);
  const area = getArea(city.slug);
  /*
   * Columbus Integration Brief 02: same geo-neutral article set as the city page.
   * These pages are noindex for now, but they still render to visitors, and two
   * of the three shared defaults are Chicago-titled.
   */
  /*
   * Brief 187 (C6): the same tagged-article rule as the city page — ≥3 articles
   * tagged to THIS city (Brief 188 removed the region fallback). `getCityTaggedArticles`
   * reads one site-wide index memoised for a minute, so these ~11,000 pages do
   * not each query Postgres; null keeps the hand-picked defaults exactly.
   */
  const tagged = await getCityTaggedArticles(city.slug);
  const articles = tagged?.articles ?? getArticles(
    city.state === 'Ohio' ? [...OHIO_ARTICLE_SLUGS] : DEFAULT_ARTICLE_SLUGS
  );
  /*
   * Columbus Integration Brief 02, Track B: same region scoping as the city
   * page. An Ohio city-service page lists the Ohio areas and the Ohio trust
   * line; every Illinois page is unchanged (the default region).
   */
  const gridRegion = gridRegionFor(city.slug);
  const gridCities = getGridCities(gridRegion);
  const cityNameUpper = city.name.toUpperCase();

  // Local Office cities render the video hero, which carries the page's <h1> —
  // but only if the city actually has a LocalOfficeContent file. Elgin and
  // Algonquin are registry type 'local-office' with Coverage Area content only
  // (Brief 70), so they hit the `null` branch below and get NO hero at all.
  // That left those 90 routes with no <h1> — in fact no heading of any kind.
  const localHeroContent = city.type === 'local-office' ? getLocalOfficeContent(city.slug) : null;
  const heroProvidesH1 = city.type !== 'local-office' || Boolean(localHeroContent);

  // When no hero rendered, the Service Intro heading below — which is already
  // the first and largest thing on the page ("Hydro Jetting Services in Elgin,
  // Illinois", 32px Carmine) — becomes the <h1> instead of a <p>. Semantics
  // only: the classes are identical either way, so nothing moves on screen, and
  // pages that DO have a hero keep exactly one <h1> (the hero's).
  const IntroHeading = heroProvidesH1 ? 'p' : 'h1';

  return (
    <>
      {/* ── 1. HERO ──────────────────────────────────────────────────────── */}
      {city.type === 'local-office' ? (
        localHeroContent ? <CityVideoHero hero={localHeroContent.hero} /> : null
      ) : (
        <CityServiceHero
          serviceTitle={s.serviceTitle}
          cityName={city.name}
          serviceHeroImage={s.serviceHeroImage}
          office={office}
          gbpLabel={city.name}
          area={area}
          callout={s.heroCallout}
        />
      )}

      {/* ── 2. HERO-NAV ──────────────────────────────────────────────────── */}
      <HeroNav />

      {/* ── 2b. SEO BREADCRUMB (Brief 64) — Home › Category › Hub › City Service */}
      <div className="bg-cream-100">
        <Breadcrumbs
          items={cityServiceCrumbs(city.slug, city.name, service.serviceSlug, service.serviceTitle)}
        />
      </div>

      {/* ── 3–7. CREAM CONTENT WRAPPER (mirrors CoverageAreaCity structure) ── */}
      <div className="cream bg-cream-100">
        <div className="city-page-content mx-auto w-[90%] lg:w-[81%]">

          {/* ── 3 + 4. SERVICE INTRO (heading + body + image) ────────────── */}
          <section className="f grid grid-cols-1 items-stretch gap-10 pt-[50px] lg:grid-cols-2 lg:pt-[130px]">
            <div className="flex flex-col justify-start">
              {/* Brief 95 (A.3): serviceIntro.heading was saved + merged but never
                  rendered — wire it, falling back to the old hard-coded literal
                  when empty (Secondary Section below proves this template's
                  headings are meant to be per-page editable). */}
              <IntroHeading className="red-text mb-6 font-display text-[28px] font-bold uppercase leading-tight tracking-tight text-brand-600 md:text-[32px]">
                {s.serviceIntro.heading || `WE'VE GOT YOU COVERED, ${cityNameUpper}`}
              </IntroHeading>
              <div className="space-y-4">
                {s.serviceIntro.paragraphs.map((p, i) => (
                  <p key={i} className="font-body text-[16px] leading-[24px] text-navy-800">
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <div className="relative min-h-[300px] overflow-hidden rounded-[5px]">
              {s.serviceIntro.image ? (
                cityMediaNode(s.serviceIntro.image, { alt: city.name }, `J. Blanton Plumbing video: ${city.name}`)
              ) : (
                <div className="absolute inset-0" style={{ background: '#F9F3EC' }} aria-hidden="true" />
              )}
            </div>
          </section>

          {/* ── 5. GOOGLE MAP ────────────────────────────────────────────── */}
          {/* Brief 154 (Track E1): state from the registry entry, defaulting
              to 'Illinois' so every existing city's embed URL is unchanged. */}
          <iframe
            className="city-page-map my-[100px] h-[570px] w-full border-0"
            loading="lazy"
            src={`https://maps.google.com/maps?hl=en&q=${encodeURIComponent(`${city.name}, ${city.state ?? 'Illinois'}`)}&t=&z=14&ie=UTF8&iwloc=B&output=embed`}
            title={`Map of ${city.name}, ${city.state ?? 'Illinois'}`}
          />

          {/* ── 6. SECONDARY CONTENT (LOCAL SEO) ────────────────────────── */}
          <section className="secondary-section mb-[50px] grid grid-cols-1 items-stretch gap-10 lg:mb-[130px] lg:grid-cols-[470px_1fr]">
            <div className="relative min-h-[250px] overflow-hidden rounded-[5px]">
              {s.secondarySection.image ? (
                cityMediaNode(s.secondarySection.image, { alt: '', 'aria-hidden': 'true' }, `J. Blanton Plumbing video: ${city.name}`)
              ) : (
                <div className="absolute inset-0" style={{ background: '#F9F3EC' }} aria-hidden="true" />
              )}
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="red-text mb-4 font-display text-[28px] font-bold uppercase leading-tight tracking-tight text-brand-600 md:text-[32px]">
                {s.secondarySection.heading}
              </h2>
              <div className="space-y-4">
                {s.secondarySection.paragraphs.map((p, i) => (
                  <p key={i} className="font-body text-[16px] leading-[24px] text-navy-800">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </section>

          {/* ── 7. OUR SERVICES ACCORDION ────────────────────────────────── */}
          {city.type === 'local-office' ? (
            (() => {
              const localContent = getLocalOfficeContent(city.slug);
              return localContent ? (
                <CityServicesAccordion
                  heading={localContent.services.heading}
                  categories={localContent.services.categories}
                />
              ) : null;
            })()
          ) : (
            <CityServicesMenu citySlug={city.slug} />
          )}

          {/* ── 8. REVIEWS WIDGET ────────────────────────────────────────── */}
          {(() => {
            const elfsightId =
              city.type === 'local-office'
                ? (getLocalOfficeContent(city.slug)?.reviews.elfsightId ?? getElfsightContentId(city.slug))
                : getElfsightContentId(city.slug);
            return (
              <div className="city-page-gr mb-[100px]">
                <GoogleReviews widgetId={elfsightId} />
              </div>
            );
          })()}

        </div>
      </div>

      {/* ── 9. "TURNING BAD CALLS TO GOOD CALLS" TAGLINE ────────────────── */}
      {/* Brief 95 (B.3): Global Settings is the single source for this tagline —
          do not re-hard-code it here. */}
      <div className="py-[40px] text-center">
        <p className="ep-tiktok-headline font-display text-[24px] font-bold text-navy-800">
          {settings.taglineTurning || 'J Blanton Plumbing - Turning Bad Calls to Good Calls'}
        </p>
      </div>

      {/* ── 9. RELATED ARTICLES ──────────────────────────────────────────── */}
      <section className="city-articles mx-auto max-w-[1200px] px-6 pb-[80px]">
        {/* Brief 187 (C6): one slot, so an untagged city is unchanged. */}
        {tagged ? (
          <>
            <ArticleGrid articles={articles} />
            <CityMoreArticles more={tagged.more} />
          </>
        ) : (
          <ArticleGrid articles={articles} />
        )}
      </section>

      {/* ── 10. CITY-LOCATIONS GRID ──────────────────────────────────────── */}
      <section className="mx-auto max-w-[1200px] px-6 pb-[80px]">
        {/* Brief 230: a pilot hub's legacy-template service page lists the pilot's noindexed towns as text. */}
        <CityLocationsGrid cities={gridCities} region={gridRegion} unlinkPilotNoindex={Boolean(city.pilot)} />
      </section>

      {/* ── 11. FAQ ACCORDION ────────────────────────────────────────────── */}
      <section className="mx-auto max-w-[1200px] px-6 pb-[60px]">
        <FaqAccordion faqs={s.faqs} />
      </section>
    </>
  );
}
