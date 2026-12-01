// Shared shape of the website's content pages (solutions, company, resources, legal, demo).
// content/pages/vi.ts and content/pages/en.ts must both satisfy `SitePages`.
//
// Honesty rules for every string in these files (see docs/beta-readiness/BETA_SCOPE_LOCK.md):
// - A feature is described as available only if the repository shows it exists (Hi Daniel! LMS
//   features listed on /lms/, Dan Platform modules). Everything else carries status "roadmap".
// - No invented figures, customers, people, dates, prices, awards or quotes.
// - No sign-up, trial, waitlist or account-provisioning flow (owner approval required).

export type IconName =
  | "school"
  | "building"
  | "briefcase"
  | "teacher"
  | "book"
  | "layers"
  | "users"
  | "check"
  | "chart"
  | "sparkles"
  | "message"
  | "calendar"
  | "shield"
  | "plug"
  | "phone"
  | "globe"
  | "target"
  | "heart"
  | "compass"
  | "rocket"
  | "lightbulb"
  | "clipboard"
  | "survey"
  | "game"
  | "key"
  | "lock"
  | "code"
  | "file"
  | "mail"
  | "help"
  | "monitor"
  | "refresh"
  | "eye"
  | "scale"
  | "handshake"
  | "megaphone"
  | "image"
  | "video";

/** Release status shown as a badge. Only "available"/"beta" may describe something as usable today. */
export type Status = "available" | "beta" | "roadmap";

export type Action = { label: string; href: string; variant?: "primary" | "ghost" };

export type CardItem = {
  icon?: IconName;
  title: string;
  text: string;
  status?: Status;
  href?: string;
  linkLabel?: string;
  points?: string[];
};

export type Block =
  | { type: "cards"; id?: string; eyebrow?: string; title: string; intro?: string; items: CardItem[]; columns?: 2 | 3 | 4 }
  | { type: "split"; id?: string; eyebrow?: string; title: string; paragraphs: string[]; points?: string[] }
  | { type: "steps"; id?: string; eyebrow?: string; title: string; intro?: string; items: { title: string; text: string }[] }
  | { type: "faq"; id?: string; title: string; items: { q: string; a: string }[] }
  | { type: "notice"; id?: string; tone: "info" | "warning"; title: string; text: string }
  | { type: "facts"; id?: string; title: string; intro?: string; items: { label: string; value: string }[] }
  | { type: "downloads"; id?: string; title: string; intro?: string; items: { label: string; href: string; note: string }[] }
  | { type: "cta"; title: string; text?: string; actions: Action[] };

export type PageMeta = { title: string; description: string };

export type InfoPage = {
  meta: PageMeta;
  /** Short name used in breadcrumbs. */
  crumb: string;
  hero: { eyebrow: string; title: string; lead: string; status?: string; actions?: Action[] };
  blocks: Block[];
};

export type LegalPage = {
  meta: PageMeta;
  crumb: string;
  title: string;
  intro: string;
  /** "Last updated" date shown under the title (ISO yyyy-mm-dd). */
  updated: string;
  sections: { id: string; title: string; paragraphs: string[]; points?: string[] }[];
};

export type HelpPage = {
  meta: PageMeta;
  crumb: string;
  hero: { eyebrow: string; title: string; lead: string };
  searchLabel: string;
  searchPlaceholder: string;
  allTopics: string;
  noResults: string;
  resultsCount: string; // "{n}" is replaced by the number of matches
  categories: { id: string; icon: IconName; title: string; text: string; faqs: { q: string; a: string }[] }[];
  guidesTitle: string;
  guides: { title: string; text: string; href: string }[];
  stillNeedHelp: { title: string; text: string; actions: Action[] };
};

export type ContactPage = {
  meta: PageMeta;
  crumb: string;
  hero: { eyebrow: string; title: string; lead: string };
  topicsTitle: string;
  topics: { id: string; icon: IconName; title: string; text: string; subject: string; bring: string[] }[];
  channelTitle: string;
  emailLabel: string;
  phoneLabel: string;
  writeEmail: string;
  /** Shown when no verified contact channel is configured (NEXT_PUBLIC_CONTACT_EMAIL unset). */
  noChannel: { title: string; text: string };
  privacyNote: string;
  notForTitle: string;
  notFor: string[];
  related: Action[];
};

export type SitePages = {
  ui: {
    home: string;
    breadcrumbLabel: string;
    status: Record<Status, string>;
    draftTitle: string;
    draftText: string;
    onThisPage: string;
    lastUpdated: string;
    learnMore: string;
  };
  solutions: InfoPage;
  solutionPages: Record<"schools" | "academies" | "business" | "teachers", InfoPage>;
  about: InfoPage;
  careers: InfoPage;
  press: InfoPage;
  webinars: InfoPage;
  developers: InfoPage;
  mobile: InfoPage;
  demo: InfoPage;
  contact: ContactPage;
  help: HelpPage;
  terms: LegalPage;
  privacy: LegalPage;
  cookies: LegalPage;
};
