/**
 * T-036 — the "Explore all our plumbing services" list of the homepage and the 7 Tier 3 town pages: the 16
 * general services, in the approved order, plus J. Blanton's sister companies (not counted as services).
 * Typed on purpose: the approved list is an editorial choice, not everything the taxonomy routes.
 */
export interface ServiceMenuGroup {
  label: string;
  items: ReadonlyArray<{ label: string; href: string }>;
}

export const GENERAL_SERVICE_MENU: readonly ServiceMenuGroup[] = [
  { label: 'Emergency', items: [{ label: 'Emergency Plumbing', href: '/emergency-plumbing' }] },
  {
    label: 'Plumbing Repairs & Leaks',
    items: [
      { label: 'Residential Plumbing', href: '/services/plumbing' },
      { label: 'Leak Detection & Repair', href: '/leak-repairs' },
    ],
  },
  {
    label: 'Drains & Sewer',
    items: [
      { label: 'Drain Cleaning', href: '/drain-cleaning' },
      { label: 'Sewer Rodding', href: '/sewer-rodding' },
      { label: 'Hydro Jetting', href: '/hydro-jetting' },
      { label: 'Sewer Repair', href: '/services/sewer' },
    ],
  },
  {
    label: 'Basement & Flood Protection',
    items: [
      { label: 'Overhead Sewer & Flood Control', href: '/overhead-sewer-systems' },
      { label: 'Sump & Ejector Pumps', href: '/sump-pumps' },
      { label: 'Catch Basin Cleaning & Repair', href: '/catch-basin' },
    ],
  },
  {
    label: 'Water Heaters & Water Quality',
    items: [
      { label: 'Water Heaters', href: '/services/water-heater' },
      { label: 'Water Filtration & Softeners', href: '/water-filtration-systems' },
    ],
  },
  {
    label: 'Gas',
    items: [
      { label: 'Gas Leak & Gas Line Repair', href: '/gas-line-repair' },
      { label: 'Gas Fireplace Repair', href: '/gas-line-repair#gas-fireplace' },
    ],
  },
  {
    label: 'Commercial',
    items: [
      { label: 'Commercial Plumbing', href: '/services/commercial' },
      { label: 'Commercial Water Heaters', href: '/commercial-water-heater' },
    ],
  },
];

export const GENERAL_SERVICE_COUNT = GENERAL_SERVICE_MENU.reduce((n, g) => n + g.items.length, 0);

export const ALSO_FROM_J_BLANTON: ServiceMenuGroup = {
  label: 'Also From J. Blanton',
  items: [
    { label: 'J. Blanton Water Restoration', href: 'https://jblantonrestoration.com/' },
    { label: 'J. Blanton Bathrooms', href: 'https://jblantonbathrooms.com/' },
  ],
};

/** A town carousel card's service (the last segment of its hub link) → the general page it opens. */
const TOWN_CARD_PAGES: Readonly<Record<string, string>> = {
  'drain-cleaning': '/drain-cleaning',
  'sewer-repair': '/services/sewer',
  'sump-pumps': '/sump-pumps',
  'toilet-installation-repair': '/services/plumbing#bathroom',
  'water-heater-repair': '/services/water-heater',
  'emergency-plumbing': '/emergency-plumbing',
  'burst-pipe-repair': '/emergency-plumbing',
  'leak-repairs': '/leak-repairs',
};
export const townCardPage = (service: string): string => TOWN_CARD_PAGES[service] ?? '/services';
