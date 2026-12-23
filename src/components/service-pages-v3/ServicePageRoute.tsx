import type { ComponentType } from 'react';
import type { Metadata } from 'next';
import { getGlobalSettingsCached } from '@/lib/cms/global-settings';
import { getRatingContext } from '@/lib/cms/office-ratings';
import { breadcrumbListJsonLd } from '@/lib/schema/breadcrumb-list';
import { faqPageJsonLd, ldJson } from '@/lib/schema/city-pages';
import { organizationRef } from '@/lib/schema/organization-ref';
import { CANONICAL_BASE } from '@/lib/seo';
import ServicePageRoot from './ServicePageRoot';
import type { ServicePageFaq, ServicePageProps } from './types';
import ServicesHub from './pages/ServicesHub';
import ResidentialPlumbing, { faqs as residentialFaqs } from './pages/ResidentialPlumbing';
import CommercialPlumbing, { faqs as commercialFaqs } from './pages/CommercialPlumbing';
import LeakRepairs, { faqs as leakFaqs } from './pages/LeakRepairs';
import DrainCleaning, { faqs as drainFaqs } from './pages/DrainCleaning';
import SumpPumps, { faqs as sumpFaqs } from './pages/SumpPumps';
import CatchBasin, { faqs as catchBasinFaqs } from './pages/CatchBasin';
import GasLineRepair, { faqs as gasFaqs } from './pages/GasLineRepair';
import WaterFiltrationSystems, { faqs as filtrationFaqs } from './pages/WaterFiltrationSystems';
import SewerRodding, { faqs as roddingFaqs } from './pages/SewerRodding';
import HydroJetting, { faqs as jettingFaqs } from './pages/HydroJetting';
import OverheadSewerSystems, { faqs as overheadFaqs } from './pages/OverheadSewerSystems';

/**
 * T-036 — what each of the 12 general service routes renders. The route files stay explicit static
 * routes (a top-level `[service]` segment would collide with `[city]`, CLAUDE.md).
 *
 * Content is code (converted from the approved mockups), not CMS. Titles carry no brand (the root
 * layout's template adds it once) and there is NO `alternates`: the root layout emits the self-canonical.
 */
interface PageDef {
  title: string;
  description: string;
  /** The page's H1: the last breadcrumb step and the Service node's name. */
  name: string;
  Page: ComponentType<ServicePageProps>;
  faqs: readonly ServicePageFaq[];
}

const PAGES = {
  '/services': {
    title: 'Plumbing Services',
    description:
      'J. Blanton Plumbing offers emergency, residential, commercial, sewer, drain, water heater, and water quality services throughout the Chicago metro.',
    name: 'Our Plumbing Services',
    Page: ServicesHub,
    faqs: [],
  },
  '/services/plumbing': {
    title: 'Residential Plumbing Services',
    description:
      "Toilets, showers, faucets, sinks, disposals and washer hookups. We fix what's wrong and tell you when replacing makes more sense.",
    name: 'Residential Plumbing Services',
    Page: ResidentialPlumbing,
    faqs: residentialFaqs,
  },
  '/services/commercial': {
    title: 'Commercial Plumbing Services',
    description:
      'Drains, sewer lines, water heaters and grease traps for restaurants, offices, stores and multi-unit buildings. We plan the work around your hours.',
    name: 'Commercial Plumbing',
    Page: CommercialPlumbing,
    faqs: commercialFaqs,
  },
  '/leak-repairs': {
    title: 'Leak Detection & Repair',
    description:
      'Stain on the ceiling or a water bill that keeps going up? We find where the water is coming from and fix it. Upfront pricing, every time.',
    name: 'Leak Detection & Repair',
    Page: LeakRepairs,
    faqs: leakFaqs,
  },
  '/drain-cleaning': {
    title: 'Drain Cleaning Services',
    description:
      'Slow or clogged sink, tub, shower or toilet? We clear the drain and tell you what caused it. Upfront pricing, every time.',
    name: 'Drain Cleaning Services',
    Page: DrainCleaning,
    faqs: drainFaqs,
  },
  '/sump-pumps': {
    title: 'Sump Pump Repair & Installation',
    description:
      'Sump pump not keeping up? We repair, replace and install sump pumps, battery backups and ejector pumps. Upfront pricing, every time.',
    name: 'Sump & Ejector Pump Repair and Installation',
    Page: SumpPumps,
    faqs: sumpFaqs,
  },
  '/catch-basin': {
    title: 'Catch Basin Cleaning & Repair',
    description:
      'Water pooling in the yard? We clean out the catch basin, clear the line it drains into and check its condition. Upfront pricing, every time.',
    name: 'Catch Basin Cleaning and Repair',
    Page: CatchBasin,
    faqs: catchBasinFaqs,
  },
  '/gas-line-repair': {
    title: 'Gas Leak & Gas Line Repair',
    description:
      'We find gas leaks, repair the piping and pressure-test the line so your gas can be turned back on. Upfront pricing, every time.',
    name: 'Gas Leak & Gas Line Repair',
    Page: GasLineRepair,
    faqs: gasFaqs,
  },
  '/water-filtration-systems': {
    title: 'Water Filtration Systems & Softeners',
    description:
      'Scale on the faucets, a chlorine taste or cloudy water? We test your water first, then recommend the right filter or softener.',
    name: 'Home Water Filtration and Softener Systems',
    Page: WaterFiltrationSystems,
    faqs: filtrationFaqs,
  },
  '/sewer-rodding': { title: 'Sewer Rodding in Chicago & the Suburbs', description: 'Sewer backing up into your basement? We rod sewer lines across Chicago and the suburbs, with the price confirmed before work starts. Same-day service.', name: 'Sewer Rodding', Page: SewerRodding, faqs: roddingFaqs },
  '/hydro-jetting': { title: 'Hydro Jetting Services in Chicago', description: 'When rodding isn\'t enough, hydro jetting clears grease, roots, and buildup. Camera inspection included. We show you the problem and answer all your questions.', name: 'Hydro Jetting', Page: HydroJetting, faqs: jettingFaqs },
  '/overhead-sewer-systems': {
    title: 'Overhead Sewer System Installation & Conversion',
    description: 'Basement backing up every time it rains? We install permanent overhead sewer systems across Chicagoland and Central Ohio. Call today.',
    name: 'Overhead Sewer & Flood Control Systems',
    Page: OverheadSewerSystems,
    faqs: overheadFaqs,
  },
} satisfies Record<string, PageDef>;

export type GeneralServicePath = keyof typeof PAGES;

export function generalServiceMetadata(path: GeneralServicePath): Metadata {
  const { title, description } = PAGES[path];
  return { title, description };
}

export async function GeneralServiceRoute({ path }: { path: GeneralServicePath }) {
  const { name, description, Page, faqs }: PageDef = PAGES[path];
  const [settings, ratings] = await Promise.all([getGlobalSettingsCached(), getRatingContext(null)]);
  const company = ratings.company;
  const url = `${CANONICAL_BASE}${path}`;
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    ...(path === '/services' ? [] : [{ label: name, href: path }]),
  ];
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    serviceType: name,
    description,
    url,
    provider: organizationRef(),
    areaServed: [
      { '@type': 'State', name: 'Illinois' },
      { '@type': 'State', name: 'Ohio' },
    ],
  };
  return (
    <ServicePageRoot className={`svp3--${path.slice(1).replace(/\//g, '-')}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(service)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(breadcrumbListJsonLd(crumbs, CANONICAL_BASE))} />
      {faqs.length ? <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(faqPageJsonLd(faqs))} /> : null}
      <Page
        phone={{ href: settings.phoneHref, display: settings.phoneDisplay }}
        rating={company ? { value: company.ratingValue.toFixed(1), count: company.reviewCount.toLocaleString('en-US') } : null}
      />
    </ServicePageRoot>
  );
}
