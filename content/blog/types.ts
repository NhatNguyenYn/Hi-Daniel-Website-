// Blog content shape. Posts live in content/blog/{vi,en}/*.ts; both languages have the same ids in the same order.
//
// Body markup (one string per block):
//   "## Heading"   → h2 (also listed in the table of contents)
//   "### Heading"  → h3
//   "- item"       → bullet (consecutive bullets form one list)
//   "> text"       → highlighted note
//   anything else  → paragraph
//
// Editorial rules: no invented statistics, studies, experts, authors or customers. Claims that rely on research
// cite a real, verifiable source in `references`. Posts are signed by the organisation ("Hi Daniel! editorial team").

export type Category = "ai" | "digital" | "ecosystem";

export type Post = {
  /** Shared by both languages (links the translations). */
  id: string;
  /** URL segment in this language. */
  slug: string;
  category: Category;
  title: string;
  description: string;
  /** ISO date (yyyy-mm-dd). */
  date: string;
  body: string[];
  references?: string[];
};

export type BlogUi = {
  meta: { title: string; description: string };
  crumb: string;
  eyebrow: string;
  title: string;
  lead: string;
  categories: Record<Category, string>;
  all: string;
  searchLabel: string;
  searchPlaceholder: string;
  noResults: string;
  author: string;
  minRead: string; // "{n}" → minutes
  onThisPage: string;
  references: string;
  related: string;
  backToBlog: string;
  readMore: string;
  ctaTitle: string;
  ctaText: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  disclaimer: string;
};
