export interface FaqItem {
  question: string;
  answer: string;
}

export interface KnowledgeHubContent {
  hero: {
    heading: string;
    image: string;
  };
  intro: {
    label: string;
    body: string;
    cta: string;
    ctaHref: string;
  };
  /**
   * Brief 193: the article shown as the Featured Article card on hub page 1,
   * when the CMS field (main_pages.content.featured_article_slug) is blank.
   * Fails closed — an unknown or unpublished slug renders no card.
   */
  featuredArticleSlug: string;
  faqs: {
    label: string;
    body: string;
    items: FaqItem[];
  };
  /** Elfsight Google Reviews widget UUID (Brief 96 — bare ID, not a class name). */
  reviewsWidgetId: string;
}

export const KNOWLEDGE_HUB: KnowledgeHubContent = {
  hero: {
    heading: 'KNOWLEDGE HUB',
    image: 'https://d1rplazj5a80fb.cloudfront.net/images/kh-hero.jpg',
  },
  intro: {
    label: 'HELPFUL ARTICLES',
    body: 'Our team of tenacious plumbers are always ready to leap into action to save your day, no matter how light or severe the situation.',
    cta: 'VIEW SERVICES',
    ctaHref: '/services',
  },
  // T-003: the prototype's cover story (In the Community is never the featured article).
  featuredArticleSlug: 'sewer-replacement-old-homes-chicagoland',
  faqs: {
    label: 'FAQ',
    body: "Got questions? Whether you're curious about our services, need tips for maintaining your plumbing, or want to know what sets J. Blanton Plumbing apart, you'll find the answers right here.",
    items: [
      {
        question: 'How often should I have my drains professionally cleaned?',
        answer:
          'For most households, annual drain cleaning is a good rule of thumb — more frequently if you notice slow drains, recurring clogs, or unpleasant odors. Our team can assess your system and recommend a schedule that makes sense for your home.',
      },
      {
        question: 'What should I do if I have a burst pipe?',
        answer:
          'Shut off your main water supply immediately, then call us. While you wait, move valuables away from the affected area and document damage for insurance purposes. Do not attempt to use electrical outlets or appliances near standing water.',
      },
      {
        question: 'How do I know if I need to replace my water heater?',
        answer:
          'Signs include rusty or discolored hot water, rumbling or popping noises during heating, a unit older than 10–12 years, or inconsistent hot water supply. If your heater is leaking around the tank itself, replacement is typically the only safe option.',
      },
    ],
  },
  reviewsWidgetId: '67911321-4b72-4209-b157-fc9812eadd3b',
};

/**
 * T-003 — the hub approved in Prototipos/Hub/index.html: its fixed copy, and the defaults of the
 * fields an editor can change in /admin/knowledge-hub (main_pages.content). `KNOWLEDGE_HUB` above
 * stays for the topic / area pages, which keep the old hero.
 */
export interface KhHubBrowseCard {
  /** The problem area, as the prototype names it. */
  title: string;
  /** One line; hidden on mobile. */
  blurb: string;
  /** The EXISTING topic this area maps to (kh_terms.slug) — no topics were created for the hub. */
  topic: string;
}

export const KH_HUB = {
  /** Stored hero_heading values that mean "not set": the old hero's default. */
  legacyHeadings: ['knowledge hub'],
  hero: {
    eyebrow: 'Knowledge Hub · Illinois & Ohio',
    heading: "Know What's Wrong Before You Call",
    lead: 'Plain answers from the jobs we do every day, so you can spot a problem early, fix the small stuff yourself and know what a real repair looks like.',
    saLink: 'Watch Straight Answers',
    featuredLabel: 'Featured',
    minRead: 'min read',
    readStory: 'Read the story',
  },
  trust: {
    label: 'Why homeowners trust J. Blanton',
    items: ['In business since 1993', 'Now in Columbus & Central Ohio', 'Licensed & bonded'],
    /** "4.7★ from 11,605 Google reviews" — the company numbers from office_ratings; left out without them. */
    reviews: (rating: string, count: string) => `${rating}★ from ${count} Google reviews`,
  },
  season: {
    eyebrow: 'Right Now · Winter',
    heading: 'Is Your Plumbing Ready for Winter?',
    startHere: 'Start Here',
    /** The prototype's order; each shows only while published and tagged Seasonal. */
    slugs: [
      'pipe-insulation-101',
      'prepare-your-home-plumbing-for-the-chicago-cold-snap',
      '5-signs-you-need-to-call-an-emergency-plumber',
    ],
  },
  sa: {
    heading: 'Quick Answers From Real Jobs',
    featuredSlug: 'water-heater-leaking-bottom',
    playLabel: (title: string) => `Play video: ${title}`,
    readAnswer: 'Read the Full Answer',
    seeAll: 'See All Straight Answers',
  },
  browse: {
    eyebrow: 'Browse by Problem',
    heading: "What's Going On at Your House?",
    count: (n: number) => `${n} ${n === 1 ? 'guide' : 'guides'}`,
    cards: [
      { title: 'Sewer Backups & Main Line', blurb: 'Water coming up through floor drains, gurgling toilets, every drain slow at once.', topic: 'sewers' },
      { title: 'Sewer Pipes & Repair', blurb: 'Cracked, sagging or root-filled sewer lines, and the ways to fix them.', topic: 'sewers' },
      { title: 'Basement Flooding', blurb: 'Water in the basement after heavy rain, snowmelt or a backup.', topic: 'emergency' },
      { title: 'Water Heaters', blurb: 'No hot water, leaks, odd noises, and when to repair or replace.', topic: 'water-heaters' },
      { title: 'Inside Drains & Toilets', blurb: 'Clogs, slow drains, running toilets and those tiny flies by the sink.', topic: 'drains' },
      { title: 'Sump & Ejector Pumps', blurb: "Pumps that run nonstop, won't kick on, or quit in the middle of a storm.", topic: 'drains' },
      { title: 'Leaks & Water Lines', blurb: 'Hidden leaks, frozen pipes, outdoor faucets and the line into your house.', topic: 'plumbing-tips' },
      { title: 'Gas', blurb: 'Gas line work for appliances, and what to do if you smell gas.', topic: 'gas-lines' },
    ] as KhHubBrowseCard[],
  },
  latest: {
    eyebrow: 'Latest',
    heading: 'Latest Articles',
    more: 'More Articles',
    next: 'Next',
    prev: 'Back',
    navLabel: 'Articles pages',
    pageLabel: (n: number) => `Page ${n}`,
    error: 'We couldn’t load articles right now.',
    retry: 'Try again',
    empty: 'No articles here yet.',
  },
  community: {
    eyebrow: 'From Our Team',
    heading: 'In the Community',
    badge: 'Community',
    seeAll: 'See All Community News',
  },
  cta: {
    eyebrow: 'Ready When You Are',
    heading: "Still Not Sure What's Going On?",
    body: "Tell us what you're seeing and we'll send a plumber to take a look. Call anytime, day or night.",
    call: 'Call Now:',
    schedule: 'Schedule Service',
    image: '/images/services/sewer/final-cta-street.webp',
  },
} as const;
