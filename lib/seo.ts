// Centralized SEO for hidaniel.io.vn (landing only — static export).
// Single source of truth for the canonical host, OG image and JSON-LD.
// Everything here uses only real information from content/vi.ts /
// content/en.ts and public/brand/. No GSC/GA tokens (none exist).
// No Dan Platform URLs: that app lives on another host and requires login.

import type { Metadata } from "next";

/** Canonical host — live host is www (apex 308-redirects to www). */
export const SITE_URL = "https://www.hidaniel.io.vn";
export const SITE_NAME = "Hi Daniel!";

/**
 * Real brand logo (1254x1254, verified 2026-11-28 from
 * public/brand/logo-hi-daniel.png). It is a SQUARE LOGO, not a 1200x630
 * social card — used as the OG image only because no dedicated OG card
 * exists in the repo. Do not present it as a 1200x630 card; create a real
 * OG card later and point OG_IMAGE_URL at it.
 */
export const OG_IMAGE_URL = `${SITE_URL}/brand/logo-hi-daniel.png`;
export const OG_IMAGE_WIDTH = 1254;
export const OG_IMAGE_HEIGHT = 1254;

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

export type Locale = "vi" | "en";

/** Canonical + reciprocal hreflang (vi / en / x-default = vi, the default language). */
export function pageAlternates(
  canonicalPath: string,
  viPath: string,
  enPath: string | null,
): NonNullable<Metadata["alternates"]> {
  return {
    canonical: absoluteUrl(canonicalPath),
    languages: {
      vi: absoluteUrl(viPath),
      ...(enPath ? { en: absoluteUrl(enPath) } : {}),
      "x-default": absoluteUrl(viPath),
    },
  };
}

/**
 * Full per-page metadata. Callers must pass the page's own title /
 * description (from content/vi.ts or content/en.ts) — never reuse the
 * home page's strings here, or OG/Twitter would show the wrong title.
 * Root-layout metadata supplies metadataBase + site defaults; this
 * overrides url/title/description/canonical/hreflang per page.
 */
export function buildPageMetadata(opts: {
  title: string;
  description: string;
  locale: Locale;
  canonicalPath: string;
  viPath: string;
  enPath: string | null;
  /** Drafts (legal texts pending review) are reachable but not indexed. */
  noindex?: boolean;
  /** Blog posts use "article" with their publication date. */
  article?: { publishedTime: string; modifiedTime?: string; section?: string };
}): Metadata {
  const url = absoluteUrl(opts.canonicalPath);
  const ogLocale = opts.locale === "vi" ? "vi_VN" : "en_US";
  const otherLocale = opts.locale === "vi" ? "en_US" : "vi_VN";
  return {
    title: opts.title,
    description: opts.description,
    alternates: pageAlternates(opts.canonicalPath, opts.viPath, opts.enPath),
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      ...(opts.article
        ? {
            type: "article" as const,
            publishedTime: opts.article.publishedTime,
            modifiedTime: opts.article.modifiedTime ?? opts.article.publishedTime,
            section: opts.article.section,
          }
        : { type: "website" as const }),
      locale: ogLocale,
      alternateLocale: [otherLocale],
      url,
      siteName: SITE_NAME,
      title: opts.title,
      description: opts.description,
      images: [
        {
          url: OG_IMAGE_URL,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [OG_IMAGE_URL],
    },
  };
}

/** Site-level JSON-LD (Organization + WebSite). Rendered once, in the root layout. */
export function siteJsonLd(description: string): Record<string, unknown>[] {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: OG_IMAGE_URL,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
      },
      description,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description,
      inLanguage: "vi",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ];
}

/** Per-page WebPage JSON-LD. One per public page, with that page's own URL. */
export function webPageJsonLd(opts: {
  url: string;
  name: string;
  description: string;
  inLanguage: Locale;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": opts.url,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: opts.inLanguage,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
  };
}

/** BreadcrumbList JSON-LD from (name, path) pairs, home first. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

/** BlogPosting JSON-LD. The author is the organisation (posts are written by the Hi Daniel! editorial team). */
export function articleJsonLd(opts: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  inLanguage: Locale;
  section: string;
  wordCount: number;
}): Record<string, unknown> {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": url,
    mainEntityOfPage: url,
    url,
    headline: opts.headline,
    description: opts.description,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    inLanguage: opts.inLanguage,
    articleSection: opts.section,
    wordCount: opts.wordCount,
    image: OG_IMAGE_URL,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

/** FAQPage JSON-LD — only for pages whose visible content is that exact list of questions and answers. */
export function faqJsonLd(items: { q: string; a: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
