// Shape shared by the content-driven sub-pages (products, solutions, about, contact, beta, help, blog).
// vi.ts and en.ts must both provide every slug; TypeScript fails the build otherwise.

export const PAGE_SLUGS = ["products", "solutions", "pricing", "about", "contact", "beta", "help", "blog"] as const;
export type PageSlug = (typeof PAGE_SLUGS)[number];

/** Availability labels. Only these five may be shown next to a product (Owner directive). */
export type StatusKey = "available" | "closedBeta" | "comingSoon" | "planned" | "unavailable";

export type PageCard = {
  title: string;
  text: string;
  /** Product availability pill. */
  status?: StatusKey;
  /** Short bullet list under the text (capabilities or known limits). */
  points?: string[];
  /** Small caption, e.g. "Giới hạn hiện tại". */
  caption?: string;
  /** Plan price line (pricing page only; filled from the dictionary so the numbers exist in one place). */
  price?: string;
  /** Internal link (absolute path incl. locale). */
  href?: string;
  linkLabel?: string;
};

export type PageSection = {
  id?: string;
  title?: string;
  intro?: string;
  cards?: PageCard[];
  faq?: { q: string; a: string }[];
  /** Plain notice box (information the Owner still has to supply). */
  notice?: { title: string; text: string };
};

export type Page = {
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  subtitle: string;
  sections: PageSection[];
  cta?: { label: string; href: string };
};

export type PagesCommon = {
  statusLabels: Record<StatusKey, string>;
  statusLegend: Record<StatusKey, string>;
  home: string;
  skip: string;
};
