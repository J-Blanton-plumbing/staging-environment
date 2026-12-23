/** What a general service page needs at render: the site phone and the live company rating. */
export interface ServicePageProps {
  phone: { href: string; display: string };
  /** The company's Google numbers (daily Mainline sync). Null hides every rating item. */
  rating: { value: string; count: string } | null;
}

export interface ServicePageFaq {
  q: string;
  a: string;
}
